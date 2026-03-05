import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClock,
  faLocationDot,
  faMicrophone,
} from "@fortawesome/free-solid-svg-icons";
import type { Session } from "@/data/siteData";

type SessionCardProps = {
  session: Session;
};

export default function SessionCard({ session }: SessionCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-300 hover:shadow-md">
      <h3 className="font-heading text-lg font-semibold text-slate-900">
        {session.title}
      </h3>
      <p className="mt-2 flex items-center text-sm text-slate-600">
        <FontAwesomeIcon
          icon={faMicrophone}
          className="mr-2 text-sm text-teal-700"
        />
        講者：{session.speaker}
      </p>
      <p className="mt-1 flex items-center text-sm text-slate-600">
        <FontAwesomeIcon
          icon={faClock}
          className="mr-2 text-sm text-teal-700"
        />
        時間：{session.time}
      </p>
      <p className="mt-1 flex items-center text-sm text-slate-600">
        <FontAwesomeIcon
          icon={faLocationDot}
          className="mr-2 text-sm text-teal-700"
        />
        場地：{session.stage} / {session.room}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        {session.description}
      </p>
    </article>
  );
}
