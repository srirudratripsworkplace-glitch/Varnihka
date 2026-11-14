"use client";
import Image from "next/image";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  Upload,
  CheckCircle2,
  ShieldCheck,
  Info,
  X,
} from "lucide-react";
import { categories } from "@/lib/data";
import { supabase, configured } from "@/lib/supabase";
import { enquirySchema } from "@/lib/validation";
import { Button } from "./ui/button";
type Kind = "Buy" | "Sell" | "General" | "Site Visit";
export function EnquiryForm({
  mode = "General",
  compact = false,
}: {
  mode?: Kind;
  compact?: boolean;
}) {
  const [kind, setKind] = useState<Kind>(mode);
  const [step, setStep] = useState(1);
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const [refId, setRefId] = useState("");
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get("kind") === "Site Visit") setKind("Site Visit");
    if (form.current) {
      const field = form.current.elements.namedItem(
        "reference",
      ) as HTMLInputElement | null;
      if (field) field.value = q.get("id") || "";
    }
  }, [kind]);
  useEffect(() => {
    const urls = files.map((f) => URL.createObjectURL(f));
    setPreviews(urls);
    return () => urls.forEach(URL.revokeObjectURL);
  }, [files]);
  function next() {
    if (!form.current) return;
    const active = Array.from(
      form.current.querySelectorAll<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >(
        `[data-step="${step}"] input,[data-step="${step}"] select,[data-step="${step}"] textarea`,
      ),
    );
    if (active.every((el) => el.reportValidity())) {
      setStep(step + 1);
      setMessage("");
    }
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setSuccess(false);
    const fd = new FormData(e.currentTarget);
    fd.set("kind", kind);
    const result = enquirySchema.safeParse(Object.fromEntries(fd.entries()));
    if (!result.success) {
      setMessage(
        result.error.issues
          .map((i) => `${i.path.join("")}: ${i.message}`)
          .join(". "),
      );
      return;
    }
    if (!configured || !supabase) {
      setMessage(
        "Demo mode: your form has been validated, but nothing has been saved or sent. Live enquiries need the business Supabase connection.",
      );
      return;
    }
    setBusy(true);
    try {
      files.forEach((file) => fd.append("photos", file));
      const { data, error } = await supabase.functions.invoke("submit", {
        body: fd,
      });
      if (error) throw error;
      if (!data?.reference) throw new Error("No acknowledgement received");
      setRefId(data.reference);
      setSuccess(true);
      e.currentTarget?.reset();
      setFiles([]);
    } catch {
      setMessage(
        "Your submission could not be saved. Please try again. We have not confirmed receipt.",
      );
    } finally {
      setBusy(false);
    }
  }
  if (success)
    return (
      <div className="success-panel" role="status">
        <CheckCircle2 size={48} />
        <h2>Thank you. Let’s take the next step.</h2>
        <p>
          Your{" "}
          {kind === "Sell"
            ? "property has been submitted for private review"
            : "enquiry has been received"}
          .
        </p>
        <strong>Reference: {refId}</strong>
        <p>
          {kind === "Sell"
            ? "Your property is not public. Our team must review and approve it before publication."
            : "Keep this reference for future conversations with our team."}
        </p>
        <Button
          onClick={() => {
            setSuccess(false);
            setStep(1);
          }}
        >
          Submit another enquiry
        </Button>
      </div>
    );
  const field = (
    name: string,
    label: string,
    options: {
      type?: string;
      required?: boolean;
      placeholder?: string;
      min?: string;
      pattern?: string;
      maxLength?: number;
    } = {},
  ) => (
    <label>
      {label}
      {options.required && " *"}
      <input
        name={name}
        {...options}
        step={options.type === "number" ? "any" : undefined}
      />
    </label>
  );
  return (
    <div className={`form-panel ${compact ? "compact" : ""}`}>
      <div className="form-title">
        <span className="eyebrow">
          {kind === "Sell"
            ? "YOUR PROPERTY, NEW POSSIBILITIES"
            : "LET’S START WITH YOU"}
        </span>
        <h2>
          {kind === "Sell"
            ? "Tell us about your property."
            : "What do you have in mind?"}
        </h2>
        <p>
          {kind === "Sell"
            ? "Share the details. We’ll help you take the next step."
            : "A few details help us make your property journey personal."}
        </p>
      </div>
      {!configured && (
        <div className="demo-note">
          <Info size={16} /> Demo mode · Forms are validated, but no data is
          saved or sent.
        </div>
      )}
      <form ref={form} onSubmit={submit} noValidate={kind === "Sell"}>
        {mode === "General" && (
          <label>
            How can we help?
            <select
              value={kind}
              onChange={(e) => {
                setKind(e.target.value as Kind);
                setStep(1);
              }}
            >
              <option>General</option>
              <option>Buy</option>
              <option>Sell</option>
              <option>Site Visit</option>
            </select>
          </label>
        )}
        {kind === "Sell" && (
          <div className="form-steps">
            {["Your details", "Property details", "Photos & review"].map(
              (s, i) => (
                <span
                  className={
                    step === i + 1 ? "current" : step > i + 1 ? "done" : ""
                  }
                  key={s}
                >
                  <i>{i + 1}</i>
                  {s}
                </span>
              ),
            )}
          </div>
        )}
        <div data-step="1" hidden={kind === "Sell" && step !== 1}>
          <div className="field-pair">
            {field(
              "name",
              kind === "Sell" ? "Owner’s full name" : "Full name",
              { required: true, maxLength: 120, placeholder: "Your full name" },
            )}
            {field("phone", "Mobile number", {
              required: true,
              type: "tel",
              pattern: "(?:\\+91[ -]?)?[6-9][0-9]{9}",
              placeholder: "10-digit Indian mobile number",
            })}
          </div>
          <div className="field-pair">
            {field("email", "Email address", {
              type: "email",
              placeholder: "you@example.com",
            })}
            <label>
              Preferred contact
              <select name="preference">
                <option>Phone</option>
                <option>WhatsApp</option>
                <option>Email</option>
              </select>
            </label>
          </div>
        </div>
        <div data-step="2" hidden={kind === "Sell" && step !== 2}>
          {kind === "Sell" &&
            field("title", "Property title", {
              required: true,
              placeholder: "e.g. Residential plot in Shankarpally",
            })}
          <div className="field-pair">
            <label>
              Property type{kind === "Sell" && " *"}
              <select name="type" required={kind === "Sell"}>
                <option value="">Select property type</option>
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            {field(
              "location",
              kind === "Sell" ? "Public locality" : "Preferred location",
              {
                required: true,
                placeholder: "City, locality, district or state",
              },
            )}
          </div>
          {kind === "Sell" && (
            <>
              <div className="field-pair">
                {field("village", "Village / area")}
                {field("city", "City", { required: true })}
              </div>
              <div className="field-pair">
                {field("district", "District", { required: true })}
                {field("state", "State", { required: true })}
              </div>
              <label>
                Full property address (private) *
                <textarea
                  name="address"
                  required
                  placeholder="Shared only with authorized Varnikha administrators"
                />
              </label>
              <div className="field-pair">
                {field("pin", "PIN code", {
                  required: true,
                  pattern: "[1-9][0-9]{5}",
                  maxLength: 6,
                })}
                {field("maps", "Google Maps URL", { type: "url" })}
              </div>
              <div className="field-pair">
                {field("area", "Property area", {
                  required: true,
                  type: "number",
                  min: "0.01",
                })}
                <label>
                  Measurement unit
                  <select name="unit">
                    {["sq ft", "sq yd", "cents", "acres"].map((u) => (
                      <option key={u}>{u}</option>
                    ))}
                  </select>
                </label>
              </div>
              {field("price", "Expected price (₹)", {
                required: true,
                type: "number",
                min: "1",
                placeholder: "Total selling price in rupees",
              })}
              <label>
                Amenities
                <input
                  name="amenities"
                  placeholder="Road access, water connection, parking…"
                />
              </label>
            </>
          )}
          {kind === "Buy" && (
            <>
              <div className="field-pair">
                {field("budget", "Budget range (₹)", {
                  placeholder: "e.g. ₹50 Lac – ₹1 Cr",
                })}
                {field("area", "Preferred area", {
                  placeholder: "e.g. 2,400 sq ft",
                })}
              </div>
              <div className="field-pair">
                {field("city", "City / district")}
                {field("state", "State")}
              </div>
            </>
          )}
          {kind === "Site Visit" && (
            <div className="field-pair">
              {field("reference", "Property reference ID", {
                required: true,
                placeholder: "VP-1001",
              })}
              {field("date", "Preferred date", {
                type: "date",
                required: true,
                min: new Date().toLocaleDateString("en-CA", {
                  timeZone: "Asia/Kolkata",
                }),
              })}
            </div>
          )}
          {kind !== "Site Visit" &&
            kind !== "Sell" &&
            field("reference", "Property reference (optional)", {
              placeholder: "If you have a particular property in mind",
            })}
          <label>
            {kind === "Sell"
              ? "Property description"
              : "Additional requirements / message"}
            <textarea
              name="requirements"
              rows={4}
              maxLength={4000}
              placeholder="Tell us a little more…"
            />
          </label>
        </div>
        <div data-step="3" hidden={kind === "Sell" && step !== 3}>
          {kind === "Sell" && (
            <>
              <label className="upload-box">
                <Upload size={27} />
                <strong>Add property photographs</strong>
                <span>Up to 8 JPEG, PNG or WebP images · 5 MB each</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={(e) => {
                    const selected = Array.from(e.target.files || []);
                    if (
                      selected.length > 8 ||
                      selected.some(
                        (f) =>
                          f.size > 5 * 1024 * 1024 ||
                          !["image/jpeg", "image/png", "image/webp"].includes(
                            f.type,
                          ),
                      )
                    ) {
                      setMessage(
                        "Choose up to 8 JPEG, PNG or WebP files, each smaller than 5 MB.",
                      );
                      e.target.value = "";
                      return;
                    }
                    setFiles(selected);
                    setMessage("");
                  }}
                />
              </label>
              <div className="upload-previews">
                {previews.map((url, i) => (
                  <div key={url}>
                    <Image
                      width={85}
                      height={70}
                      src={url}
                      alt={`Property photo ${i + 1}`}
                    />
                    <button
                      type="button"
                      aria-label={`Remove photo ${i + 1}`}
                      onClick={() => setFiles(files.filter((_, n) => n !== i))}
                    >
                      <X size={13} />
                    </button>
                  </div>
                ))}
              </div>
              <div className="privacy-note">
                <ShieldCheck size={23} />
                <p>
                  Your full address and contact details remain private. All
                  submissions require administrator approval. Please do not
                  upload ownership documents or other sensitive records.
                </p>
              </div>
              <p className="muted">
                Review your details using the Previous button before submitting.
              </p>
            </>
          )}
          <label className="checkbox">
            <input name="consent" type="checkbox" required />{" "}
            <span>
              I agree to be contacted by Varnikha Properties about this enquiry
              and accept the <Link href="/privacy/">privacy policy</Link>.
              {kind === "Sell" &&
                " I confirm I am authorized to submit this property."}
            </span>
          </label>
          <div className="honeypot" aria-hidden="true">
            <label>
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
        </div>
        {message && (
          <div className="form-message" role="alert">
            {message}
          </div>
        )}
        <div className="form-actions">
          {kind === "Sell" && step > 1 && (
            <Button
              variant="outline"
              type="button"
              onClick={() => setStep(step - 1)}
            >
              <ArrowLeft size={16} /> Previous
            </Button>
          )}
          {kind === "Sell" && step < 3 ? (
            <Button type="button" onClick={next}>
              Continue <ArrowRight size={17} />
            </Button>
          ) : (
            <Button type="submit" disabled={busy}>
              {busy
                ? "Submitting…"
                : kind === "Sell"
                  ? "Submit for review"
                  : "Send enquiry"}{" "}
              <ArrowRight size={17} />
            </Button>
          )}
        </div>
        <p className="form-footnote">
          <ShieldCheck size={13} /> Your details are used only to respond to
          your property enquiry.
        </p>
      </form>
    </div>
  );
}
