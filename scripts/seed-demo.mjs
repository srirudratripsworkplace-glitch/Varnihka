import { readFileSync } from "node:fs";
import { createConnection } from "../backend/src/mysql.mjs";

try {
  const localEnv = readFileSync("backend/.env", "utf8");
  for (const line of localEnv.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match && process.env[match[1]] === undefined) process.env[match[1]] = match[2].replace(/^("|')(.*)\1$/, "$2");
  }
} catch { /* Hostinger supplies production settings through its app environment. */ }

const image = (type) => ({
  Villas: "/demo-villa.svg",
  Apartments: "/demo-apartment.svg",
  "Open Plots": "/demo-land.svg",
  "Residential Land": "/demo-land.svg",
  "Agricultural Land": "/demo-land.svg",
  "Independent Houses": "/demo-house.svg",
  "Commercial Properties": "/demo-commercial.svg",
}[type] || "/property-placeholder.svg");
const projects = [
  { type: "Villas", title: "Willow Grove Villas", locality: "Kollur", price: 9200000, area: 200, unit: "sq yd", beds: 3, photo: "photo-1600596542815-ffad4c1539a9", featured: 1, builder: true, amenities: ["Gated community", "Clubhouse", "Landscaped gardens", "24/7 security"] },
  { type: "Villas", title: "Mokila Garden Villas", locality: "Mokila", price: 14800000, area: 260, unit: "sq yd", beds: 4, photo: "photo-1600047509807-ba8f99d2cdde", featured: 0, builder: true, amenities: ["Private garden", "Community hall", "Solar-ready homes"] },
  { type: "Villas", title: "Nallagandla Courtyard Villas", locality: "Nallagandla", price: 18500000, area: 310, unit: "sq yd", beds: 4, photo: "photo-1600607687939-ce8a6c25118c", featured: 0, amenities: ["Courtyard", "Covered parking", "Children's play area"] },
  { type: "Apartments", title: "Tellapur Heights", locality: "Tellapur", price: 7800000, area: 1250, unit: "sq ft", beds: 2, photo: "photo-1545324418-cc1e3fa10c00", featured: 1, builder: true, amenities: ["Clubhouse", "Fitness centre", "Power backup", "Lift"] },
  { type: "Apartments", title: "Kokapet Sky Residences", locality: "Kokapet", price: 12600000, area: 1680, unit: "sq ft", beds: 3, photo: "photo-1600607687920-4e2a09cf159d", featured: 0, amenities: ["Swimming pool", "Co-working lounge", "24/7 security"] },
  { type: "Apartments", title: "Ameenpur Lakeview Homes", locality: "Ameenpur", price: 6950000, area: 1120, unit: "sq ft", beds: 2, photo: "photo-1497366754035-f200968a6e72", featured: 0, amenities: ["Balcony", "Indoor games", "Water treatment"] },
  { type: "Open Plots", title: "Shankarpally Green Fields", locality: "Shankarpally", price: 5200000, area: 300, unit: "sq yd", beds: 0, photo: "photo-1500382017468-9049fed747ef", featured: 1, builder: true, amenities: ["Blacktop roads", "Street lighting", "Water connection", "Gated layout"] },
  { type: "Open Plots", title: "Maheshwaram Orchard Plots", locality: "Maheshwaram", price: 3900000, area: 240, unit: "sq yd", beds: 0, photo: "photo-1470770841072-f978cf4d019e", featured: 0, amenities: ["Tree-lined avenues", "Boundary fencing", "Electricity provision"] },
  { type: "Open Plots", title: "Yadagirigutta Sunrise Layout", locality: "Yadagirigutta", price: 2850000, area: 200, unit: "sq yd", beds: 0, photo: "photo-1500530855697-b586d89ba3ee", featured: 0, amenities: ["Approved layout", "Internal roads", "Park space"] },
  { type: "Independent Houses", title: "Ameenpur Courtyard Homes", locality: "Ameenpur", price: 8600000, area: 167, unit: "sq yd", beds: 3, photo: "photo-1600210492486-724fe5c67fb0", featured: 0, amenities: ["Private terrace", "Car parking", "Near schools"] },
  { type: "Independent Houses", title: "Patancheru Family Homes", locality: "Patancheru", price: 6800000, area: 150, unit: "sq yd", beds: 3, photo: "photo-1600566753086-00f18fb6b3ea", featured: 0, amenities: ["Independent entry", "Covered parking", "Utility room"] },
  { type: "Residential Land", title: "Shamirpet Residential Parcel", locality: "Shamirpet", price: 7400000, area: 400, unit: "sq yd", beds: 0, photo: "photo-1500382017468-9049fed747ef", featured: 0, amenities: ["Road access", "Residential surroundings", "Level plot"] },
  { type: "Agricultural Land", title: "Medak Green Acreage", locality: "Narsapur", price: 5800000, area: 2, unit: "acres", beds: 0, photo: "photo-1500382017468-9049fed747ef", featured: 0, amenities: ["Open farmland", "Road frontage", "Water source nearby"] },
  { type: "Commercial Properties", title: "Kokapet Business Square", locality: "Kokapet", price: 18500000, area: 1800, unit: "sq ft", beds: 0, photo: "photo-1486406146926-c627a92ad1ab", featured: 0, amenities: ["Street-facing frontage", "Visitor parking", "Lift access"] },
  { type: "Commercial Properties", title: "Tellapur Retail Arcade", locality: "Tellapur", price: 11200000, area: 1200, unit: "sq ft", beds: 0, photo: "photo-1497366216548-37526070297c", featured: 0, amenities: ["Ground-floor access", "Power backup", "Main-road location"] },
];

const db = await createConnection();
try {
  const [[existingBuilder]] = await db.execute("SELECT id FROM builders WHERE email=?", ["sample-builder@varnikha-properties.invalid"]);
  let builderId = existingBuilder?.id;
  if (!builderId) {
    const [created] = await db.execute(`INSERT INTO builders
      (name,company_name,tagline,description,email,phone,password_hash,is_active,verified_at,account_status)
      VALUES(?,?,?,?,?,?,?,0,NOW(),'Approved')`, [
      "Sample Project Team", "Varnika Sample Homes", "Illustrative partner listings",
      "Non-login demo builder profile used only to populate the sample projects section. Replace this content with verified information before publication.",
      "sample-builder@varnikha-properties.invalid", "0000000000", "!DEMO_PROFILE_NOT_FOR_LOGIN!",
    ]);
    builderId = created.insertId;
  }

  await db.beginTransaction();
  for (const [index, project] of projects.entries()) {
    const reference = `VP-DEMO-${String(index + 1).padStart(3, "0")}`;
    const slug = `${project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}-${reference.toLowerCase()}`;
    const [result] = await db.execute(`INSERT INTO properties
      (property_reference,builder_id,title,slug,description,property_type,listing_purpose,price,state,district,city,locality,land_area,area_unit,bedrooms,bathrooms,amenities,is_featured,status,launch_status,review_status,reviewed_at)
      VALUES(?,?,?,?,?,?,'Buy',?,'Telangana','Rangareddy','Hyderabad',?,?,?,?,?,?,?,'Published','Demo','Approved',NOW())
      ON DUPLICATE KEY UPDATE builder_id=VALUES(builder_id),title=VALUES(title),slug=VALUES(slug),description=VALUES(description),property_type=VALUES(property_type),price=VALUES(price),locality=VALUES(locality),land_area=VALUES(land_area),area_unit=VALUES(area_unit),bedrooms=VALUES(bedrooms),bathrooms=VALUES(bathrooms),amenities=VALUES(amenities),is_featured=VALUES(is_featured),status='Published',launch_status='Demo',review_status='Approved',reviewed_at=NOW()`, [
      reference, project.builder ? builderId : null, project.title, slug,
      "DEMO LISTING — Sample property content, prices, photographs, amenities and availability are illustrative and are not a real offer for sale. Verify all details before publication.",
      project.type, project.price, project.locality, project.area, project.unit, project.beds, project.beds ? 3 : 0, JSON.stringify(project.amenities), project.featured,
    ]);
    const propertyId = result.insertId || (await db.execute("SELECT id FROM properties WHERE property_reference=?", [reference]))[0][0].id;
    const photoUrl = image(project.type);
    await db.execute("UPDATE property_images SET is_primary=0 WHERE property_id=?", [propertyId]);
    const [[existingImage]] = await db.execute("SELECT id FROM property_images WHERE property_id=? AND image_path=? LIMIT 1", [propertyId, photoUrl]);
    if (existingImage) {
      await db.execute("UPDATE property_images SET is_primary=1,display_order=0 WHERE id=?", [existingImage.id]);
    } else {
      await db.execute("INSERT INTO property_images(property_id,image_path,is_primary,display_order) VALUES(?,?,1,0)", [propertyId, photoUrl]);
    }
  }
  await db.commit();
  console.log(`Seeded ${projects.length} clearly labeled sample properties across ${new Set(projects.map((item) => item.type)).size} property types.`);
} catch (error) {
  await db.rollback();
  throw error;
} finally {
  await db.end();
}
