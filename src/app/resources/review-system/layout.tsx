import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Review System for Home Services | ACERO Digital",
  description: "Build trust and attract more customers with Acero Digital's review system. Improve your online reputation, collect customer feedback, and strengthen local visibility.",
  alternates: { canonical: '/resources/review-system' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
