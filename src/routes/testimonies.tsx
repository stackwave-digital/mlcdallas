import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Send, Heart, CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PAGE_TITLE = "Share Your Testimony — MercyLife Church Dominion Temple";
const PAGE_DESCRIPTION =
  "Has God done something in your life? Share your testimony with MercyLife Church Dominion Temple in Dallas, TX and encourage someone else's faith.";

export const Route = createFileRoute("/testimonies")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: "https://mlcdallas.org/testimonies" },
    ],
  }),
  component: TestimoniesPage,
});

/* ── Form submission ───────────────────────────────────────── */

// Netlify Forms: the form is registered by the static file public/__forms.html.
// Field names here must match that file exactly.
const FORM_NAME = "testimonies";
const FORM_ENDPOINT = "/__forms.html";

type Status = "idle" | "submitting" | "success" | "error";

const inputClass =
  "w-full rounded-xl border border-border bg-white/80 px-4 py-3 text-base text-navy placeholder:text-muted-foreground/70 shadow-sm transition-colors focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 disabled:opacity-60";
const labelClass = "block text-xs uppercase tracking-[0.15em] font-semibold text-navy mb-2";

function TestimoniesPage() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") || "").trim() || "Anonymous";
    data.set("subject", `New testimony from ${name}`);
    data.set("share_permission", data.get("share_permission") ? "Yes" : "No");

    setStatus("submitting");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(`Form submission failed: ${res.status}`);
      form.reset();
      setStatus("success");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const submitting = status === "submitting";

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Header />

      <main id="main-content" className="flex-grow pt-24">
        {/* Banner */}
        <section className="relative py-20 md:py-28 bg-navy text-primary-foreground overflow-hidden border-b border-white/10">
          <div
            className="absolute inset-0 opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 30%, var(--gold) 0%, transparent 50%)",
            }}
            aria-hidden="true"
          />
          <div className="relative max-w-4xl mx-auto px-6 text-center animate-fade-up">
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="w-8 h-[1px] bg-gold" />
              <span className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">
                Testimonies
              </span>
              <span className="w-8 h-[1px] bg-gold" />
            </div>
            <h1 className="text-5xl sm:text-7xl font-serif mb-6 leading-tight">
              Share Your <span className="italic text-gold">Testimony</span>
            </h1>
            <p className="text-primary-foreground/75 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed">
              What has God done for you? A healing, a breakthrough, an answered prayer. Your story
              can strengthen someone else's faith.
            </p>
            <p className="mt-6 font-serif italic text-gold/90 text-lg">
              “They overcame him by the blood of the Lamb and by the word of their testimony.”
              <span className="block not-italic font-sans text-xs uppercase tracking-[0.2em] text-primary-foreground/60 mt-2">
                Revelation 12:11
              </span>
            </p>
          </div>
        </section>

        {/* Form */}
        <section className="py-16 md:py-24 bg-secondary/20" aria-label="Testimony form">
          <div className="max-w-2xl mx-auto px-6">
            {status === "success" ? (
              <div
                className="text-center rounded-2xl glass-card border border-gold/20 shadow-material-2 p-10 md:p-14"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2 className="w-14 h-14 text-gold mx-auto mb-6" aria-hidden="true" />
                <h2 className="font-serif text-3xl text-navy mb-3">Thank you for sharing!</h2>
                <p className="text-muted-foreground font-light leading-relaxed max-w-md mx-auto">
                  We've received your testimony and we're rejoicing with you. To God be the glory!
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-navy/20 text-navy font-semibold text-sm hover:border-gold hover:text-gold transition-colors cursor-pointer"
                  >
                    Share another
                  </button>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-gold text-navy font-semibold text-sm shadow-gold hover:scale-[1.02] transition-all"
                  >
                    Back to Home <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : (
              <form
                name={FORM_NAME}
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="rounded-2xl glass-card border border-white/50 shadow-material-2 p-6 sm:p-10 space-y-6"
              >
                <input type="hidden" name="form-name" value={FORM_NAME} />
                <input type="hidden" name="subject" value="" />
                {/* Honeypot: hidden from people, bots fill it in */}
                <p className="hidden" aria-hidden="true">
                  <label>
                    Don't fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                  </label>
                </p>

                <div className="flex items-center gap-3 pb-2">
                  <Heart className="w-5 h-5 text-gold" aria-hidden="true" />
                  <h2 className="font-serif text-2xl text-navy">Tell us what God has done</h2>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="t-name" className={labelClass}>
                      Your name
                    </label>
                    <input
                      id="t-name"
                      name="name"
                      autoComplete="name"
                      placeholder="Leave blank to stay anonymous"
                      className={inputClass}
                      disabled={submitting}
                    />
                  </div>
                  <div>
                    <label htmlFor="t-phone" className={labelClass}>
                      Phone{" "}
                      <span className="normal-case tracking-normal font-normal">(optional)</span>
                    </label>
                    <input
                      id="t-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      className={inputClass}
                      disabled={submitting}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="t-email" className={labelClass}>
                    Email{" "}
                    <span className="normal-case tracking-normal font-normal">(optional)</span>
                  </label>
                  <input
                    id="t-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="So we can follow up with you"
                    className={inputClass}
                    disabled={submitting}
                  />
                </div>

                <div>
                  <label htmlFor="t-title" className={labelClass}>
                    Give it a title{" "}
                    <span className="normal-case tracking-normal font-normal">(optional)</span>
                  </label>
                  <input
                    id="t-title"
                    name="title"
                    placeholder="e.g. Healed from a long illness"
                    className={inputClass}
                    disabled={submitting}
                  />
                </div>

                <div>
                  <label htmlFor="t-testimony" className={labelClass}>
                    Your testimony <span className="text-gold">*</span>
                  </label>
                  <textarea
                    id="t-testimony"
                    name="testimony"
                    required
                    minLength={20}
                    rows={8}
                    placeholder="Share what happened and how God showed up for you…"
                    className={`${inputClass} resize-y min-h-[180px]`}
                    disabled={submitting}
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    name="share_permission"
                    value="Yes"
                    className="mt-1 w-4 h-4 accent-[var(--gold)] cursor-pointer"
                    disabled={submitting}
                  />
                  <span className="text-sm text-muted-foreground leading-relaxed">
                    MercyLife Church may share my testimony in services, on the website, or on
                    social media to encourage others.
                  </span>
                </label>

                {status === "error" && (
                  <p
                    className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-4 py-3"
                    role="alert"
                  >
                    Something went wrong sending your testimony. Please try again in a moment.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-gold text-navy font-semibold shadow-gold hover:scale-[1.01] transition-all disabled:opacity-70 disabled:hover:scale-100 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" /> Sending…
                    </>
                  ) : (
                    <>
                      Send My Testimony <Send className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
