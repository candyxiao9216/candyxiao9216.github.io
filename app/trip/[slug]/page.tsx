import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Roadbook from "../../Roadbook";
import { getTrip, trips } from "../../trips";

export function generateStaticParams() { return trips.map((trip) => ({ slug: trip.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const trip = getTrip(slug);
  if (!trip) return {};
  const title = `${trip.city} 5天4晚家庭路书｜南洋双城`;
  const description = `${trip.subtitle}，4位大人和1位宝宝的轻松度假方案。`;
  return { title, description, openGraph: { title, description, images: [trip.hero] }, twitter: { title, description, images: [trip.hero] } };
}

export default async function TripPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trip = getTrip(slug);
  if (!trip) notFound();
  return <Roadbook trip={trip} />;
}
