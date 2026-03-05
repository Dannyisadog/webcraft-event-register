import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBuilding, faUserTie } from "@fortawesome/free-solid-svg-icons";
import { speakers } from "@/data/siteData";

type SpeakerDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return speakers.map((speaker) => ({ slug: speaker.slug }));
}

export async function generateMetadata({
  params,
}: SpeakerDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const speaker = speakers.find((item) => item.slug === slug);

  if (!speaker) {
    return { title: "講者不存在" };
  }

  return {
    title: `${speaker.name} | 講者詳情`,
    description: speaker.bio,
  };
}

export default async function SpeakerDetailPage({
  params,
}: SpeakerDetailPageProps) {
  const { slug } = await params;
  const speaker = speakers.find((item) => item.slug === slug);

  if (!speaker) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-14 lg:px-8">
      <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="grid lg:grid-cols-[0.42fr_0.58fr]">
          <div className="relative min-h-[320px]">
            <Image
              src={speaker.photo}
              alt={`${speaker.name} 講者照片`}
              fill
              className="object-cover"
            />
          </div>
          <div className="p-8">
            <h1 className="font-heading text-4xl font-bold text-slate-900">
              {speaker.name}
            </h1>
            <p className="mt-3 inline-flex items-center rounded-lg bg-teal-50 px-3 py-1 text-sm font-medium text-teal-700">
              <FontAwesomeIcon icon={faUserTie} className="mr-2 text-sm" />
              {speaker.title}
            </p>
            <p className="mt-2 inline-flex items-center rounded-lg bg-slate-100 px-3 py-1 text-sm text-slate-700">
              <FontAwesomeIcon icon={faBuilding} className="mr-2 text-sm" />
              {speaker.company}
            </p>
            <p className="mt-6 text-base leading-relaxed text-slate-600">
              {speaker.longBio}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
