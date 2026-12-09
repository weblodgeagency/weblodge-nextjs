import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProfilePage from "../ProfilePage";
import { TEAM_PROFILES } from "../../data/team-profiles";

// Round 29 (Worker A, 2026-12-09): team profile pages. Check 28 found
// /about/andy-golpys/ and /about/jason-mayo/ (and every other member link
// from /about/ and /meet-the-team/) returning the replica's 404 page,
// while live serves full profile pages. Routes follow the replica's
// existing [slug] convention (see web-design-blog/[slug] and
// work/[slug]); params is a Promise in this Next.js version.

export function generateStaticParams() {
  return Object.keys(TEAM_PROFILES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const profile = TEAM_PROFILES[slug];
  if (!profile) return {};
  return {
    // Round 30: live's want-to-work <title> is "Want to work at
    // MadeByShape? | MadeByShape" (fresh r29 live HTML) while its H2 stays
    // "Want to work at Shape?" — profile.title carries the override.
    title: profile.title ? `${profile.title} | MadeByShape` : `${profile.name} | MadeByShape`,
    description: profile.introHeading,
  };
}

export default async function AboutProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const profile = TEAM_PROFILES[slug];
  if (!profile) notFound();
  return <ProfilePage profile={profile} />;
}
