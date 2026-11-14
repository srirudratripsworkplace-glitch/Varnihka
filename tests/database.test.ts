import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
test("PostgreSQL policies isolate private leads and enforce admin review/publication", async () => {
  const db = new PGlite();
  await db.exec(`create schema auth;create schema storage;
 create role anon;create role authenticated;create role service_role bypassrls;
 create table auth.users(id uuid primary key);
 create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
 create table storage.buckets(id text primary key,name text,public boolean,file_size_limit bigint,allowed_mime_types text[]);
 create table storage.objects(id uuid primary key default gen_random_uuid(),bucket_id text,name text);
 alter table storage.objects enable row level security;
 grant usage on schema public,auth,storage to anon,authenticated,service_role;
 `);
  for (const file of ["001_initial.sql", "002_approval.sql", "003_gallery.sql"])
    await db.exec(
      await readFile(
        new URL(`../supabase/migrations/${file}`, import.meta.url),
        "utf8",
      ),
    );
  await db.exec(`grant select,insert,update,delete on all tables in schema public,storage to anon,authenticated,service_role;
 insert into auth.users values('00000000-0000-0000-0000-000000000001'),('00000000-0000-0000-0000-000000000002');
 insert into public.admin_profiles(user_id)values('00000000-0000-0000-0000-000000000001');`);
  const payload = {
    kind: "Sell",
    name: "Test Owner",
    phone: "9876543210",
    address: "Private test address",
    title: "Test plot",
    location: "Public locality",
    city: "Hyderabad",
    state: "Telangana",
    type: "Residential Plots",
    price: "7200000",
    area: "2400",
    unit: "sq ft",
    requirements: "Public description",
    amenities: "Road access,Water",
  };
  await db.query(
    `insert into seller_submissions(id,reference,payload)values('10000000-0000-0000-0000-000000000001','TEST-SELL',$1)`,
    [payload],
  );
  for (const table of [
    "buyer_enquiries",
    "contact_enquiries",
    "site_visit_requests",
  ])
    await db.query(`insert into ${table}(reference,payload)values($1,$2)`, [
      `TEST-${table}`,
      { name: "Private Test Lead", phone: "9876543210" },
    ]);
  await db.exec(`set role anon`);
  for (const table of [
    "seller_submissions",
    "buyer_enquiries",
    "contact_enquiries",
    "site_visit_requests",
    "admin_profiles",
  ])
    assert.equal(
      (await db.query(`select * from ${table}`)).rows.length,
      0,
      `${table} must be private`,
    );
  await assert.rejects(
    db.query(
      `insert into buyer_enquiries(reference,payload)values('ATTACK','{}')`,
    ),
  );
  await assert.rejects(
    db.query(
      `select public.approve_submission('10000000-0000-0000-0000-000000000001')`,
    ),
  );
  await db.exec(
    `reset role;set role authenticated;set "request.jwt.claim.sub"='00000000-0000-0000-0000-000000000002'`,
  );
  assert.equal(
    (await db.query("select * from seller_submissions")).rows.length,
    0,
  );
  await assert.rejects(
    db.query(
      `select public.approve_submission('10000000-0000-0000-0000-000000000001')`,
    ),
  );
  await db.exec(
    `reset role;set role authenticated;set "request.jwt.claim.sub"='00000000-0000-0000-0000-000000000001'`,
  );
  assert.equal(
    (await db.query("select * from seller_submissions")).rows.length,
    1,
  );
  const approval = await db.query<{ id: string }>(
    `select public.approve_submission('10000000-0000-0000-0000-000000000001') as id`,
  );
  const id = approval.rows[0].id;
  await db.query(
    `select public.set_property_gallery($1,array['https://example.com/gallery.jpg'])`,
    [id],
  );
  const repeated = await db.query<{ id: string }>(
    `select public.approve_submission('10000000-0000-0000-0000-000000000001') as id`,
  );
  assert.equal(repeated.rows[0].id, id, "Approval must be idempotent");
  assert.equal((await db.query("select * from properties")).rows.length, 1);
  await db.exec(`reset role;set role anon`);
  assert.equal(
    (await db.query("select * from properties")).rows.length,
    0,
    "Approved draft must stay private",
  );
  assert.equal(
    (await db.query("select * from property_images")).rows.length,
    0,
  );
  await assert.rejects(
    db.query(
      `select public.set_property_gallery($1,array['https://example.com/attacker.jpg'])`,
      [id],
    ),
  );
  await db.exec(
    `reset role;set role authenticated;set "request.jwt.claim.sub"='00000000-0000-0000-0000-000000000001'`,
  );
  await db.query(
    `update properties set published=true,image='https://example.com/approved.jpg' where id=$1`,
    [id],
  );
  await db.exec(`reset role;set role anon`);
  const published = await db.query<Record<string, unknown>>(
    "select * from properties",
  );
  assert.equal(published.rows.length, 1);
  assert.equal(
    (await db.query("select * from property_images")).rows.length,
    1,
  );
  for (const field of ["address", "phone", "email", "payload"])
    assert.equal(
      field in published.rows[0],
      false,
      `Private ${field} must not be copied`,
    );
  await db.exec(
    `reset role;set role authenticated;set "request.jwt.claim.sub"='00000000-0000-0000-0000-000000000001'`,
  );
  await db.query(
    `update buyer_enquiries set status='Contacted',notes='Internal test note' where reference='TEST-buyer_enquiries'`,
  );
  await db.query(
    `update properties set published=false,status='Sold' where id=$1`,
    [id],
  );
  await db.exec(`reset role;set role anon`);
  assert.equal((await db.query("select * from properties")).rows.length, 0);
  await assert.rejects(db.query(`select public.allow_submission('test-rate')`));
  await db.exec(`reset role;set role service_role`);
  for (let i = 0; i < 6; i++) {
    const rate = await db.query<{ allowed: boolean }>(
      `select public.allow_submission('test-rate') as allowed`,
    );
    assert.equal(rate.rows[0].allowed, i < 5);
  }
  await db.close();
});
