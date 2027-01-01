import Link from "next/link";
import { CalculatorCard } from "@/components/CalculatorCard";
import { AdBlock } from "@/components/AdBlock";
import { homeMetadata } from "@/lib/seo";

export const metadata = homeMetadata();

const featured = [
  { title: "Loan Calculator", description: "Estimate monthly payments, total interest, and your repayment schedule.", href: "/loan-calculator", icon: "↗" },
  { title: "ROI Calculator", description: "See your return on investment and compare the result with your starting cost.", href: "/roi-calculator", icon: "⌁" },
  { title: "Net Cash Flow", description: "Compare cash coming in and going out to understand your net cash position.", href: "/cash-flow-calculator", icon: "⇄" },
];

export default function HomePage() {
  return (
    <article className="py-8 sm:py-12">
      <section className="relative isolate overflow-hidden rounded-[2rem] bg-[#111c30] px-6 py-12 text-white shadow-xl sm:px-10 sm:py-16 lg:px-14">
        <div className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 -z-10 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
        <p className="mb-4 inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-blue-200">Clear answers. Better decisions.</p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">The numbers you need, without the guesswork.</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">Free, easy-to-use calculators for finance, business, and everyday math. Enter your numbers and get a clear answer in seconds.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="#calculators" className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/20 hover:bg-blue-800">Explore calculators <span aria-hidden="true">↓</span></Link>
          <Link href="/net-present-value-calculator" className="rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">Calculate project NPV <span aria-hidden="true">→</span></Link>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300"><span>✓ Free to use</span><span>✓ No account needed</span><span>✓ Results update instantly</span></div>
      </section>

      <AdBlock slot="header" format="horizontal" className="my-8 min-h-[90px]" />

      <section id="calculators" className="scroll-mt-28 pt-8" aria-labelledby="featured-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div><p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-blue-700">Start here</p><h2 id="featured-heading" className="text-2xl font-bold text-slate-900 sm:text-3xl">Popular calculators</h2></div>
          <span className="text-sm text-slate-600">Practical tools, ready when you are</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => <CalculatorCard key={item.href} {...item} />)}
        </div>
      </section>

      <AdBlock slot="below-result" format="rectangle" className="my-10 min-h-[250px]" />

      <section className="pt-4" aria-labelledby="business-heading">
        <div className="mb-6"><p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-blue-700">For your work and plans</p><h2 id="business-heading" className="text-2xl font-bold text-slate-900 sm:text-3xl">Business & finance tools</h2></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <CalculatorCard title="Net Present Value (NPV)" description="Discount future project cash flows to today and assess an investment at your required return." href="/net-present-value-calculator" icon="∑" />
          <CalculatorCard title="Profit & Pricing" description="Work out profit, markup, and margin to set a price with confidence." href="/profit-pricing-calculator" icon="$" />
          <CalculatorCard title="Break-even" description="Find the sales volume that covers your fixed and variable costs." href="/break-even-calculator" icon="⌖" />
          <CalculatorCard title="Growth" description="Calculate CAGR and growth rates across a chosen period." href="/growth-calculator" icon="↗" />
          <CalculatorCard title="Unit Economics" description="Understand customer acquisition cost, lifetime value, and their ratio." href="/unit-economics-calculator" icon="◎" />
          <CalculatorCard title="Percentage" description="Calculate a percentage, percentage change, discounts, and more." href="/percentage-calculator" icon="%" />
        </div>
      </section>

      
      <section className="mt-12" aria-labelledby="categories-heading">
        <div className="mb-6 max-w-3xl">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-blue-700">Choose by the question you are asking</p>
          <h2 id="categories-heading" className="text-2xl font-bold text-slate-900 sm:text-3xl">Calculator categories, explained</h2>
          <p className="mt-3 text-slate-700">A calculator is only useful when it matches the decision in front of you. JCalc groups its nine calculators into three categories: personal finance for borrowing and returns, business tools for pricing, costs, cash and growth, and everyday math for percentages. The examples below use round numbers so you can follow each step, then replace them with your own figures in the calculator.</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <section className="rounded-2xl border border-slate-200 bg-white p-6" aria-labelledby="personal-heading">
            <h3 id="personal-heading" className="text-lg font-bold text-slate-900">Personal &amp; finance</h3>
            <p className="mt-3 text-sm leading-6 text-slate-700">Use this category before you borrow or judge an investment. The <Link className="font-medium text-blue-700 underline hover:text-blue-900" href="/loan-calculator">Loan Calculator</Link> turns a loan amount, annual interest rate and term into a monthly payment, total paid and total interest, so you can compare offers on cost rather than on the headline rate alone. The <Link className="font-medium text-blue-700 underline hover:text-blue-900" href="/roi-calculator">ROI Calculator</Link> compares a final value with what you put in, which helps you see whether a gain is large relative to the money and risk involved.</p>
            <h4 className="mt-5 text-sm font-bold text-slate-900">Worked example: loan cost</h4>
            <p className="mt-2 text-sm leading-6 text-slate-700">Borrow 10,000 at 12% annual interest over 1 year (12 monthly payments). The monthly rate is 12% ÷ 12 = 1%. Applying the payment formula gives about <strong className="text-slate-900">888.49 per month</strong>. Over 12 payments that is 10,661.85 in total, so the interest cost is <strong className="text-slate-900">661.85</strong> — the figure to compare when another lender offers a different rate or term.</p>
            <h4 className="mt-5 text-sm font-bold text-slate-900">Worked example: return</h4>
            <p className="mt-2 text-sm leading-6 text-slate-700">If 5,000 grows to 6,500, the gain is 1,500. ROI = 1,500 ÷ 5,000 × 100 = <strong className="text-slate-900">30%</strong>. ROI does not show how long the gain took, so read it alongside the time period.</p>
          </section>
          <section className="rounded-2xl border border-slate-200 bg-white p-6" aria-labelledby="business-tools-heading">
            <h3 id="business-tools-heading" className="text-lg font-bold text-slate-900">Business</h3>
            <p className="mt-3 text-sm leading-6 text-slate-700">These six tools cover the numbers behind running and growing a business. <Link className="font-medium text-blue-700 underline hover:text-blue-900" href="/profit-pricing-calculator">Profit &amp; Pricing</Link> separates margin from markup when you set a price. <Link className="font-medium text-blue-700 underline hover:text-blue-900" href="/break-even-calculator">Break-even</Link> finds the sales volume that covers fixed and variable costs. <Link className="font-medium text-blue-700 underline hover:text-blue-900" href="/cash-flow-calculator">Net Cash Flow</Link> compares money in with money out for a period. <Link className="font-medium text-blue-700 underline hover:text-blue-900" href="/net-present-value-calculator">Net Present Value (NPV)</Link> discounts future project cash flows to today&apos;s value at your required return. <Link className="font-medium text-blue-700 underline hover:text-blue-900" href="/growth-calculator">Growth</Link> works out CAGR and growth rates over a chosen period, and <Link className="font-medium text-blue-700 underline hover:text-blue-900" href="/unit-economics-calculator">Unit Economics</Link> compares customer acquisition cost (CAC) with lifetime value (LTV).</p>
            <h4 className="mt-5 text-sm font-bold text-slate-900">Worked example: break-even</h4>
            <p className="mt-2 text-sm leading-6 text-slate-700">Suppose fixed costs are 12,000, each unit sells for 50, and each unit costs 30 to make or deliver. Each sale contributes 50 − 30 = 20 toward fixed costs. Break-even units = 12,000 ÷ 20 = <strong className="text-slate-900">600 units</strong>, which is 600 × 50 = <strong className="text-slate-900">30,000 in revenue</strong>. Below 600 units the fixed costs are not covered; above it, each extra unit adds 20 before any other costs.</p>
            <h4 className="mt-5 text-sm font-bold text-slate-900">Worked example: margin vs markup</h4>
            <p className="mt-2 text-sm leading-6 text-slate-700">Buy at 40 and sell at 50 and the profit is 10. The margin is 10 ÷ 50 = <strong className="text-slate-900">20%</strong> of the selling price, while the markup is 10 ÷ 40 = <strong className="text-slate-900">25%</strong> on cost. Mixing those two up is a common pricing mistake, which is why the calculator shows both.</p>
          </section>
          <section className="rounded-2xl border border-slate-200 bg-white p-6" aria-labelledby="math-heading">
            <h3 id="math-heading" className="text-lg font-bold text-slate-900">Math, science &amp; students</h3>
            <p className="mt-3 text-sm leading-6 text-slate-700">The <Link className="font-medium text-blue-700 underline hover:text-blue-900" href="/percentage-calculator">Percentage Calculator</Link> handles the percentage questions that come up in homework, grades, discounts, price changes and science results: what a percentage of a number is, what percentage one number is of another, and how much a value has increased or decreased. Students planning borrowing can also use the <Link className="font-medium text-blue-700 underline hover:text-blue-900" href="/loan-calculator">Loan Calculator</Link> to estimate payments before taking a student loan.</p>
            <h4 className="mt-5 text-sm font-bold text-slate-900">Worked example: percentage of a number</h4>
            <p className="mt-2 text-sm leading-6 text-slate-700">15% of 240 = (15 ÷ 100) × 240 = <strong className="text-slate-900">36</strong>. So a 15% discount on a 240 price saves 36 and leaves 204 to pay.</p>
            <h4 className="mt-5 text-sm font-bold text-slate-900">Worked example: percentage change</h4>
            <p className="mt-2 text-sm leading-6 text-slate-700">A score rising from 80 to 92 has increased by 12. Percentage change = (92 − 80) ÷ 80 × 100 = <strong className="text-slate-900">15% increase</strong>. Note the starting value, 80, is the divisor — using the new value instead would give the wrong answer.</p>
          </section>
        </div>
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h3 className="text-lg font-bold text-slate-900">How to check any result</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-6 text-sm leading-6 text-slate-700">
            <li><strong className="text-slate-900">Check the inputs first.</strong> Most wrong answers come from a rate entered as 12 instead of 0.12, a term in years where months were expected, or costs left out of a break-even calculation.</li>
            <li><strong className="text-slate-900">Sanity-check the size.</strong> A monthly loan payment should be more than the loan divided by the number of payments when interest is charged; a break-even volume should rise when fixed costs rise.</li>
            <li><strong className="text-slate-900">Remember what is not included.</strong> Loan estimates do not include fees, taxes or insurance unless you add them to the amount; ROI and NPV depend on the values and discount rate you choose and are not a promise of future returns.</li>
            <li><strong className="text-slate-900">Use the formula notes on each calculator page</strong> to see exactly how the answer was worked out before you rely on it for a borrowing, pricing or investment decision.</li>
          </ol>
        </div>
      </section>

      <section className="mt-12 grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-[.7fr_1.3fr]">
        <div><p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-blue-700">Built for clarity</p><h2 className="text-2xl font-bold text-slate-900">Useful answers, explained simply</h2></div>
        <div className="space-y-4 text-slate-600"><p>JCalc brings everyday math and financial planning tools into one straightforward place. Each calculator is designed to make inputs easy to understand and results quick to use.</p><p>Calculations run in your browser, and many tools include formula explanations and examples so you can see how the answer is worked out.</p><div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-sm font-medium"><Link className="text-blue-700 hover:text-blue-900" href="/about">Learn about JCalc →</Link><Link className="text-blue-700 underline hover:text-blue-900" href="/contact">Contact JCalc →</Link><a className="text-blue-700 underline hover:text-blue-900" href="mailto:alejunov9@gmail.com">alejunov9@gmail.com</a></div></div>
      </section>
      <AdBlock slot="footer" format="horizontal" className="mt-10 min-h-[90px]" />
    </article>
  );
}
