import { useState } from "react";
import Container from "../components/Container";

type Status =
  | { type: "idle"; msg: "" }
  | { type: "success"; msg: string }
  | { type: "error"; msg: string };

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<Status>({ type: "idle", msg: "" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ type: "idle", msg: "" });
    setLoading(true);

    try {
      const form = e.currentTarget;
      const formData = new FormData(form);

      // ✅ Replace with your Web3Forms key for scaffolding site
      formData.append("access_key", "6787002b-2e73-45d6-8106-e24e80704a5a");
      formData.append("subject", "New Quote Request — London Scaffolding Company");
      formData.append("from_name", "londonscaffoldingcompany.co.uk");

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        setStatus({
          type: "success",
          msg: "Thanks — your request has been sent. We’ll contact you shortly.",
        });
        form.reset();
      } else {
        setStatus({
          type: "error",
          msg: "Submission failed. Please try again.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        msg: "Network error. Please try again shortly.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="bg-white">
      {/* Top strip */}
      <div className="border-b border-slate-200 bg-slate-50">
        <Container className="py-2">
          <p className="text-xs text-slate-600">
            London Scaffolding Company • Residential & Commercial • Fast Quotes
          </p>
        </Container>
      </div>

      {/* Main section */}
      <section>
        <Container className="py-10 sm:py-14">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* LEFT PANEL (different look) */}
            <div className="lg:col-span-7">
              <div className="h-full rounded-3xl bg-slate-900 p-8 sm:p-10 text-white">
                <p className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
                  Scaffolding Services • London
                </p>

                <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-6xl">
                  London scaffolding
                  <span className="block text-white/70">made simple.</span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                  Safe, reliable access solutions for roofing, extensions, renovations and
                  commercial projects. Tell us what you need — we’ll send a quick quote.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <p className="text-sm font-semibold">Fast quote turnaround</p>
                    <p className="mt-1 text-sm text-white/70">
                      Quick response on enquiries.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <p className="text-sm font-semibold">Safety-first approach</p>
                    <p className="mt-1 text-sm text-white/70">
                      Professional setup and standards.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <p className="text-sm font-semibold">Residential & commercial</p>
                    <p className="mt-1 text-sm text-white/70">
                      From homes to large sites.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <p className="text-sm font-semibold">London-wide coverage</p>
                    <p className="mt-1 text-sm text-white/70">
                      All areas across London.
                    </p>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6 text-sm text-white/70">
                  <p className="font-medium text-white/90">Typical jobs:</p>
                  <p className="mt-2">
                    Roofing • Loft conversions • Painting & rendering • Extensions • Commercial access
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT FORM CARD */}
            <div className="lg:col-span-5">
              <div
                id="quote-form"
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-8"
              >
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                  Get a quote
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Fill in the details — we’ll get back to you.
                </p>

                <form onSubmit={onSubmit} className="mt-6 space-y-4">
                  {/* Honeypot */}
                  <input type="checkbox" name="botcheck" className="hidden" />

                  <div>
                    <label className="text-sm font-medium text-slate-700">Full name</label>
                    <input
                      name="name"
                      required
                      placeholder="Your name"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none
                                 focus:bg-white focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-sm font-medium text-slate-700">Email</label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="you@email.com"
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none
                                   focus:bg-white focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-slate-700">Phone</label>
                      <input
                        name="phone"
                        required
                        placeholder="Phone number"
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none
                                   focus:bg-white focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-700">Area / postcode</label>
                    <input
                      name="location"
                      required
                      placeholder="e.g. NW10, Wembley, Ealing..."
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none
                                 focus:bg-white focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-700">Project details</label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      placeholder="What scaffolding do you need? (roofing, extension, painting, etc.)"
                      className="mt-1 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none
                                 focus:bg-white focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
                    />
                  </div>

                  {status.msg && (
                    <div
                      className={`rounded-xl border px-4 py-3 text-sm ${
                        status.type === "success"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                          : "border-rose-200 bg-rose-50 text-rose-800"
                      }`}
                    >
                      {status.msg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
                  >
                    {loading ? "Sending..." : "Request quote"}
                  </button>

                  <p className="text-xs text-slate-500">
                    By submitting, you agree we can contact you about your enquiry.
                  </p>
                </form>
              </div>

              {/* Small note below form */}
              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                <p className="font-semibold">Need it urgent?</p>
                <p className="mt-1 text-slate-600">
                  Add “urgent” in your message and we’ll prioritise the callback.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Bottom simple section */}
      <section className="border-t border-slate-200 bg-white">
        <Container className="py-10">
          <div className="grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="text-base font-semibold">Residential</h3>
              <p className="mt-2 text-sm text-slate-600">
                Extensions, loft conversions, roof access and renovations.
              </p>
            </div>
            <div>
              <h3 className="text-base font-semibold">Commercial</h3>
              <p className="mt-2 text-sm text-slate-600">
                Site access solutions for shops and larger buildings.
              </p>
            </div>
            <div>
              <h3 className="text-base font-semibold">Flexible hire</h3>
              <p className="mt-2 text-sm text-slate-600">
                Short and long-term scaffolding options.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
