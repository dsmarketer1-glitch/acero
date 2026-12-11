import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Contact ACERO Digital | Let's Grow Your Business",
  description: "Contact Acero Digital to grow your home service business with expert SEO, Google Ads, Local SEO, and digital marketing solutions. Get started today!",
  alternates: { canonical: '/contact' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
