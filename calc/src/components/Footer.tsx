import Link from "next/link";
import { AdBlock } from "./AdBlock";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <AdBlock slot="footer" format="horizontal" className="mb-8 min-h-[90px]" />
        <nav aria-label="Legal and site links" className="mb-6">
          <ul className="flex flex-wrap gap-x-5 gap-y-3 text-sm">
            <li>
              <Link href="/" className="text-slate-600 hover:text-blue-800 hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-slate-600 hover:text-blue-800 hover:underline">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-slate-600 hover:text-blue-800 hover:underline">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="text-slate-600 hover:text-blue-800 hover:underline">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="text-slate-600 hover:text-blue-800 hover:underline">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link href="/loan-calculator" className="text-slate-600 hover:text-blue-800 hover:underline">
                Loan Calculator
              </Link>
            </li>
            <li>
              <Link href="/roi-calculator" className="text-slate-600 hover:text-blue-800 hover:underline">
                ROI Calculator
              </Link>
            </li>
            <li>
              <Link href="/percentage-calculator" className="text-slate-600 hover:text-blue-800 hover:underline">
                Percentage Calculator
              </Link>
            </li>
            <li>
              <Link href="/profit-pricing-calculator" className="text-slate-600 hover:text-blue-800 hover:underline">
                Profit & Pricing
              </Link>
            </li>
            <li>
              <Link href="/break-even-calculator" className="text-slate-600 hover:text-blue-800 hover:underline">
                Break-even
              </Link>
            </li>
            <li>
              <Link href="/cash-flow-calculator" className="text-slate-600 hover:text-blue-800 hover:underline">
                Net Cash Flow
              </Link>
            </li>
            <li>
              <Link href="/net-present-value-calculator" className="text-slate-600 hover:text-blue-800 hover:underline">
                Net Present Value (NPV)
              </Link>
            </li>
            <li>
              <Link href="/growth-calculator" className="text-slate-600 hover:text-blue-800 hover:underline">
                Growth
              </Link>
            </li>
            <li>
              <Link href="/unit-economics-calculator" className="text-slate-600 hover:text-blue-800 hover:underline">
                Unit Economics
              </Link>
            </li>
          </ul>
        </nav>
        <p className="mb-3 text-sm text-slate-700">
          Questions or feedback? Email{" "}
          <a href="mailto:alejunov9@gmail.com" className="font-medium text-blue-700 underline hover:text-blue-900">
            alejunov9@gmail.com
          </a>{" "}
          or visit the{" "}
          <Link href="/contact" className="font-medium text-blue-700 underline hover:text-blue-900">
            Contact page
          </Link>
          .
        </p>
        <p className="text-sm text-slate-600">
          © {new Date().getFullYear()} JCalc. Smart Online Calculators for Everyday Math and Finance.
        </p>
      </div>
    </footer>
  );
}
