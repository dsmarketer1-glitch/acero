import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Marketing Budget Calculator for Home Services | ACERO Digital",
  description: "Use Acero Digital's budget calculator to plan your marketing spend, estimate advertising costs, and allocate your budget for better lead generation and growth.",
  alternates: { canonical: '/resources/budget-calculator' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
