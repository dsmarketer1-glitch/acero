import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Google Ads Budget Leak Report | ACERO Digital",
  description: "Find where your marketing leads are slipping away with Acero Digital's leaky bucket report. Identify conversion gaps and improve your lead generation results.",
  alternates: { canonical: '/resources/leaky-bucket-report' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
