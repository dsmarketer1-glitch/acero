import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Home Services Growth Blueprint | ACERO Digital",
  description: "Build a smarter marketing strategy with Acero Digital's growth blueprint. Discover opportunities, improve lead generation, and scale your home service business.",
  alternates: { canonical: '/resources/growth-blueprint' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
