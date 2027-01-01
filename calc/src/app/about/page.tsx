import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About JCalc",
  description:
    "Learn about JCalc and its nine free online calculators: loan, ROI, profit and pricing, break-even, cash flow, NPV, growth, unit economics, and percentage. No signup required.",
  path: "/about",
  keywords: ["JCalc", "about", "online calculators"],
});

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold text-slate-800">About JCalc</h1>

      <div className="space-y-6 text-slate-600">
        <p>
          JCalc is a free online calculator website. Our mission is to provide simple,
          accurate tools for everyday math and finance—without signups, downloads, or
          complicated interfaces.
        </p>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-slate-800">What We Offer</h2>
          <p>
            We offer nine calculators across personal finance, business, and everyday
            math, listed in full below. Each tool is free, runs in your browser, and is
            built to show its working — with formula explanations and examples where they
            help — so you can check the result instead of taking it on trust. Results are
            estimates based on the numbers you enter; they do not include lender fees,
            taxes, or other costs unless you add those yourself.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-slate-800">Our Values</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Free and accessible—no signup required</li>
            <li>Privacy-friendly—calculations run in your browser</li>
            <li>Transparent—we explain how our formulas work</li>
            <li>User-friendly—clean, fast interface</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-slate-800">Our Calculators</h2>
          <p className="mb-4">
            Every calculator currently on JCalc, grouped the same way as the site
            navigation:
          </p>
          <h3 className="mb-2 font-semibold text-slate-800">Personal &amp; finance</h3>
          <ul className="mb-4 space-y-2">
            <li><Link href="/loan-calculator" className="text-blue-700 hover:text-blue-900 underline">Loan Calculator</Link> — Monthly payment, total interest, and repayment schedule for a loan amount, rate, and term.</li>
            <li><Link href="/roi-calculator" className="text-blue-700 hover:text-blue-900 underline">ROI Calculator</Link> — Return on investment as a percentage, plus the absolute gain or loss.</li>
          </ul>
          <h3 className="mb-2 font-semibold text-slate-800">Business</h3>
          <ul className="mb-4 space-y-2">
            <li><Link href="/profit-pricing-calculator" className="text-blue-700 hover:text-blue-900 underline">Profit &amp; Pricing Calculator</Link> — Profit, margin, and markup for setting a selling price.</li>
            <li><Link href="/break-even-calculator" className="text-blue-700 hover:text-blue-900 underline">Break-even Calculator</Link> — Units and revenue needed to cover fixed and variable costs.</li>
            <li><Link href="/cash-flow-calculator" className="text-blue-700 hover:text-blue-900 underline">Net Cash Flow Calculator</Link> — Cash coming in versus cash going out, and the net position.</li>
            <li><Link href="/net-present-value-calculator" className="text-blue-700 hover:text-blue-900 underline">Net Present Value (NPV) Calculator</Link> — Future project cash flows discounted to today&apos;s value at your required return.</li>
            <li><Link href="/growth-calculator" className="text-blue-700 hover:text-blue-900 underline">Growth Calculator</Link> — CAGR and growth rates between a starting and ending value over a period.</li>
            <li><Link href="/unit-economics-calculator" className="text-blue-700 hover:text-blue-900 underline">Unit Economics Calculator</Link> — Customer acquisition cost (CAC), lifetime value (LTV), and their ratio.</li>
          </ul>
          <h3 className="mb-2 font-semibold text-slate-800">Math, science &amp; students</h3>
          <ul className="space-y-2">
            <li><Link href="/percentage-calculator" className="text-blue-700 hover:text-blue-900 underline">Percentage Calculator</Link> — A percentage of a number, one number as a percentage of another, and percentage change.</li>
          </ul>
        </section>

        <p>
          Have feedback, a correction, or a suggestion for a new calculator? Email{" "}
          <a href="mailto:alejunov9@gmail.com" className="text-blue-700 hover:text-blue-900 underline">
            alejunov9@gmail.com
          </a>{" "}
          or see the{" "}
          <Link href="/contact" className="text-blue-700 hover:text-blue-900 underline">
            Contact page
          </Link>{" "}
          for what to include in your message.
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
