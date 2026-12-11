import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "SEO vs Ads Calculator | ACERO Digital",
  description: "Compare SEO and Google Ads costs with Acero Digital's SEO vs Ads calculator. Evaluate marketing investments, estimate lead costs, and choose the right strategy.",
  alternates: { canonical: '/resources/seo-vs-ads-calculator' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
