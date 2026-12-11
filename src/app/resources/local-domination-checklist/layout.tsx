import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Local SEO Domination Checklist | ACERO Digital",
  description: "Improve your local search visibility with Acero Digital's local domination checklist. Optimize your online presence, attract nearby customers, and generate more leads.",
  alternates: { canonical: '/resources/local-domination-checklist' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
