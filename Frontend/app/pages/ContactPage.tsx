"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT } from "../components/navbar/navbar-data";
import {
  TextField,
  errCls,
  inputCls,
  labelCls,
} from "../components/subscribe/FormFields";
import {
  validateEmailOptional,
  validateIndianMobile,
} from "@/lib/subscription-validation";
import liveClassesImg from "../assets/images/hero-section-images/live-classes.png";

const INQUIRY_TYPES = [
  "General",
  "Courses",
  "Subscription",
  "Home Tuition",
  "Other",
] as const;

type InquiryType = (typeof INQUIRY_TYPES)[number];

interface ContactErrors {
  firstName?: string;
  phone?: string;
  email?: string;
  message?: string;
  terms?: string;
}

const infoHeadingCls = "text-base font-bold text-brand-white";
const infoLinkCls =
  "inline-flex items-center gap-1.5 text-sm text-brand-white/75 underline-offset-2 transition-colors hover:text-brand-white hover:underline";

export default function ContactPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [inquiryType, setInquiryType] = useState<InquiryType>("General");
  const [message, setMessage] = useState("");
  const [offers, setOffers] = useState(true);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    const errs: ContactErrors = {};
    if (firstName.trim().length < 2)
      errs.firstName = "Please enter your first name.";
    const ph = validateIndianMobile(phone);
    if (ph) errs.phone = ph;
    const em = validateEmailOptional(email);
    if (em) errs.email = em;
    if (message.trim().length < 10)
      errs.message = "Please tell us a little more (at least 10 characters).";
    if (!termsAccepted)
      errs.terms = "Please accept the Terms and Privacy Policy to continue.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setSubmitted(true);
  }

  function resetForm() {
    setFirstName("");
    setLastName("");
    setPhone("");
    setEmail("");
    setInquiryType("General");
    setMessage("");
    setOffers(true);
    setTermsAccepted(false);
    setErrors({});
    setSubmitted(false);
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-text-primary">
      <main className="flex flex-1 flex-col">
        <section
          aria-labelledby="contact-heading"
          className="relative overflow-hidden bg-brand-navy"
        >
          <Image
            src={liveClassesImg}
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            priority
            className="object-cover object-center opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/85 to-brand-navy/45"
          />
          <div className="relative mx-auto grid w-full max-w-[var(--container-wide)] gap-12 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
            {/* Left: headline + contact details over the backdrop */}
            <div className="flex flex-col text-brand-white">
              <h1
                id="contact-heading"
                className="max-w-[18ch] text-4xl leading-[1.08] font-medium text-balance sm:text-5xl"
              >
                You Have Questions, We Have Answers
              </h1>
              <p className="mt-4 max-w-[52ch] text-base leading-[1.65] text-brand-white/75">
                Talk to the Hustle Learning team about courses, subscriptions,
                home tuition or anything else — we usually reply within one
                working day.
              </p>

              <div className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:mt-auto lg:pt-16">
                <div>
                  <h2 className={infoHeadingCls}>
                    <MapPin size={17} aria-hidden="true" className="mr-1.5 inline-block align-[-3px]" />
                    Location
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-brand-white/75">
                    Hustle Learning
                    <br />
                    Delhi, India
                    <br />
                    Home tuitions across Delhi
                  </p>
                </div>
                <div>
                  <h2 className={infoHeadingCls}>Connect With Us</h2>
                  <ul className="mt-2 flex flex-col gap-1.5">
                    <li>
                      <a
                        href={CONTACT.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={infoLinkCls}
                      >
                        <MessageCircle size={15} aria-hidden="true" />
                        Chat on WhatsApp
                      </a>
                    </li>
                    <li>
                      <a href={CONTACT.telHref} className={infoLinkCls}>
                        <Phone size={15} aria-hidden="true" />
                        Call us
                      </a>
                    </li>
                    <li>
                      <a href={`mailto:${CONTACT.email}`} className={infoLinkCls}>
                        <Mail size={15} aria-hidden="true" />
                        Email us
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h2 className={infoHeadingCls}>Email</h2>
                  <p className="mt-2 text-sm">
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="break-all text-brand-white/75 underline-offset-2 transition-colors hover:text-brand-white hover:underline"
                    >
                      {CONTACT.email}
                    </a>
                  </p>
                </div>
                <div>
                  <h2 className={infoHeadingCls}>Contact</h2>
                  <p className="mt-2 text-sm">
                    <a
                      href={CONTACT.telHref}
                      className="text-brand-white/75 underline-offset-2 transition-colors hover:text-brand-white hover:underline"
                    >
                      {CONTACT.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Right: enquiry form card */}
            <div className="rounded-md border border-border bg-surface p-6 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.35)] sm:p-8">
              {submitted ? (
                <div role="status" className="flex flex-col items-start gap-3 py-6">
                  <CheckCircle2 size={36} className="text-green-600" aria-hidden="true" />
                  <h2 className="text-xl font-bold text-text-primary">
                    Thanks{firstName.trim() ? `, ${firstName.trim()}` : ""}!
                  </h2>
                  <p className="max-w-[52ch] text-sm leading-relaxed text-text-secondary">
                    Your {inquiryType.toLowerCase()} enquiry has been noted —
                    our team will get back to you shortly on WhatsApp and
                    email.
                  </p>
                  <p className="text-[12px] text-text-muted">
                    Demo form — this message was not actually sent.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-2 inline-flex h-11 items-center justify-center rounded-md border border-brand-navy/30 bg-white px-6 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  noValidate
                  aria-label="Contact Hustle Learning"
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit();
                  }}
                >
                  <h2 className="text-xl font-bold text-text-primary">
                    Tell Us What You Need
                  </h2>
                  <p className="mt-1.5 text-sm text-text-secondary">
                    Our team is ready to assist you with every detail, big or
                    small.
                  </p>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <TextField
                      id="contact-first-name"
                      label="First Name"
                      required
                      value={firstName}
                      onChangeValue={(v) => {
                        setFirstName(v);
                        setErrors((e) => ({ ...e, firstName: undefined }));
                      }}
                      placeholder="First Name"
                      autoComplete="given-name"
                      error={errors.firstName}
                    />
                    <TextField
                      id="contact-last-name"
                      label="Last Name"
                      value={lastName}
                      onChangeValue={setLastName}
                      placeholder="Last Name"
                      autoComplete="family-name"
                    />
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <TextField
                      id="contact-phone"
                      label="Phone Number"
                      required
                      type="tel"
                      inputMode="tel"
                      value={phone}
                      onChangeValue={(v) => {
                        setPhone(v);
                        setErrors((e) => ({ ...e, phone: undefined }));
                      }}
                      placeholder="Enter 10-digit mobile number"
                      autoComplete="tel"
                      error={errors.phone}
                    />
                    <TextField
                      id="contact-email"
                      label="Email Address"
                      type="email"
                      value={email}
                      onChangeValue={(v) => {
                        setEmail(v);
                        setErrors((e) => ({ ...e, email: undefined }));
                      }}
                      placeholder="student@example.com"
                      autoComplete="email"
                      error={errors.email}
                    />
                  </div>

                  <fieldset className="mt-5">
                    <legend className={labelCls}>Type of Inquiry</legend>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {INQUIRY_TYPES.map((t) => {
                        const selected = inquiryType === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setInquiryType(t)}
                            className={`inline-flex min-h-[40px] items-center rounded-md border px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-accent ${
                              selected
                                ? "border-brand-navy bg-brand-navy text-brand-white"
                                : "border-border bg-white text-text-secondary hover:border-text-muted hover:text-text-primary"
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="mt-4">
                    <label htmlFor="contact-message" className={labelCls}>
                      Message{" "}
                      <span aria-hidden="true" className="text-red-500">
                        {" *"}
                      </span>
                    </label>
                    <textarea
                      id="contact-message"
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        setErrors((er) => ({ ...er, message: undefined }));
                      }}
                      placeholder="How can we help?"
                      rows={4}
                      aria-invalid={!!errors.message}
                      aria-describedby={
                        errors.message ? "contact-message-error" : undefined
                      }
                      className={`${inputCls(!!errors.message)} h-auto py-3`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" role="alert" className={errCls}>
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex items-start gap-2">
                    <input
                      id="contact-offers"
                      type="checkbox"
                      checked={offers}
                      onChange={(e) => setOffers(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[#14213D]"
                    />
                    <label
                      htmlFor="contact-offers"
                      className="text-[13px] leading-snug text-text-secondary"
                    >
                      I&apos;d like to receive exclusive offers and updates
                    </label>
                  </div>

                  <div className="mt-3">
                    <div className="flex items-start gap-2">
                      <input
                        id="contact-terms"
                        type="checkbox"
                        checked={termsAccepted}
                        onChange={(e) => {
                          setTermsAccepted(e.target.checked);
                          setErrors((er) => ({ ...er, terms: undefined }));
                        }}
                        aria-invalid={!!errors.terms}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#14213D]"
                      />
                      <label
                        htmlFor="contact-terms"
                        className="text-[13px] leading-snug text-text-secondary"
                      >
                        I agree to the{" "}
                        <Link
                          href="/terms"
                          className="font-semibold text-text-primary underline underline-offset-2"
                        >
                          Terms and Conditions
                        </Link>{" "}
                        and{" "}
                        <Link
                          href="/privacy"
                          className="font-semibold text-text-primary underline underline-offset-2"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </label>
                    </div>
                    {errors.terms && (
                      <p role="alert" className={errCls}>
                        {errors.terms}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-md bg-brand-navy px-6 text-sm font-bold text-brand-white transition-all duration-200 hover:bg-[#24365c] hover:shadow-[0_12px_28px_rgba(20,33,61,0.28)] active:scale-[0.98] active:bg-[#0e1828]"
                  >
                    Submit
                  </button>
                  <p className="mt-3 text-center text-[12px] text-text-muted">
                    Prefer to talk?{" "}
                    <Link
                      href={CONTACT.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-text-primary underline underline-offset-2"
                    >
                      Chat on WhatsApp
                    </Link>{" "}
                    or call{" "}
                    <a
                      href={CONTACT.telHref}
                      className="font-semibold text-text-primary underline underline-offset-2"
                    >
                      {CONTACT.phoneDisplay}
                    </a>
                    .
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
