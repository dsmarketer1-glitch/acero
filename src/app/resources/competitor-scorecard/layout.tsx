import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Local Competitor Scorecard | ACERO Digital",
  description: "Analyze your competitors with Acero Digital's competitor scorecard. Compare marketing strategies, identify growth opportunities, and strengthen your market position.",
  alternates: { canonical: '/resources/competitor-scorecard' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
