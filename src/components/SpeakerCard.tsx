import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import type { Speaker } from "@/data/siteData";

type SpeakerCardProps = {
  speaker: Speaker;
};

export default function SpeakerCard({ speaker }: SpeakerCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl">
      <div className="relative h-56 overflow-hidden">
        <Image
          src={speaker.photo}
          alt={`${speaker.name} 講者照片`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <h3 className="font-heading text-xl font-semibold text-slate-900">
          {speaker.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-teal-700">
          {speaker.title}
        </p>
        <p className="text-sm text-slate-500">{speaker.company}</p>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {speaker.bio}
        </p>
        <Link
          href={`/speakers/${speaker.slug}`}
          className="mt-4 inline-flex items-center text-sm font-semibold text-emerald-700 transition hover:text-teal-700"
        >
          查看講者詳情
          <FontAwesomeIcon icon={faArrowRight} className="ml-2 text-sm" />
        </Link>
      </div>
    </article>
  );
}
