import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact JCalc. Get in touch with questions, feedback, or partnership inquiries about our free online calculators.",
  path: "/contact",
  keywords: ["contact", "JCalc"],
});

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold text-slate-800">Contact Us</h1>

      <div className="space-y-6 text-slate-600">
        <p>
          Questions, feedback, corrections, and suggestions for new calculators are all
          welcome. Email is the way to reach JCalc — there is no contact form and no
          account is needed.
        </p>

        <section className="rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="mb-2 text-lg font-semibold text-slate-800">Email JCalc</h2>
          <p>
            Send your message to:{" "}
            <a
              href="mailto:alejunov9@gmail.com"
              className="font-semibold text-blue-700 hover:text-blue-900 underline"
            >
              alejunov9@gmail.com
            </a>
          </p>
          <p className="mt-4">
            <a
              href="mailto:alejunov9@gmail.com?subject=JCalc%20feedback"
              className="inline-block rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Email alejunov9@gmail.com
            </a>
          </p>
          <p className="mt-3 text-sm text-slate-600">
            A clear subject line helps: for example, &ldquo;JCalc feedback — Loan
            Calculator&rdquo; or &ldquo;Correction — Percentage Calculator&rdquo;.
          </p>
          <p className="mt-2 text-sm text-slate-600">
            We typically respond within 2–3 business days.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-slate-800">What to Include</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Your name or a nickname</li>
            <li>Clear description of your question or feedback</li>
            <li>The calculator or page URL it is about, if applicable</li>
            <li>For a result you think is wrong: the numbers you entered and the answer you expected, so it can be reproduced and checked</li>
          </ul>
        </section>

        <p>
          For legal or privacy inquiries, please mention that in your subject line.
        </p>
      </div>

      <p className="mt-8">
        <Link href="/" className="text-blue-700 hover:text-blue-900 underline">
          ← Back to Home
        </Link>
      </p>
    </article>
  );
}
