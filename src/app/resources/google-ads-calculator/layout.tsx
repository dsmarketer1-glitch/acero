import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Google Ads ROI Calculator | ACERO Digital",
  description: "Estimate your Google Ads budget, clicks, cost per lead, and potential conversions with Acero Digital's Google Ads calculator. Plan smarter campaigns and grow.",
  alternates: { canonical: '/resources/google-ads-calculator' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
