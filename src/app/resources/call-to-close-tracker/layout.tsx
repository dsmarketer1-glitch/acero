import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Call-to-Close Tracker for Marketing | ACERO Digital",
  description: "Track calls, booked appointments, and closed deals with Acero Digital's call-to-close tracker. Measure lead conversion rates and improve your sales performance.",
  alternates: { canonical: '/resources/call-to-close-tracker' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
