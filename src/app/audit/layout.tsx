import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Free Digital Marketing Audit for Home Services | ACERO Digital",
  description: "Get a free digital marketing audit from Acero Digital. Identify SEO, Google Ads, website, and lead generation gaps to improve your online visibility and growth.",
  alternates: { canonical: '/audit' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
