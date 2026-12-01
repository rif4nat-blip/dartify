import Link from "next/link";

type Item = { href: string; label: string };

export default function PageNav({
  back,
  next,
  extra,
}: {
  back?: Item;
  next?: Item;
  extra?: Item[];
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        {back && (
          <Link href={back.href} className="btn-ghost">
            &larr; {back.label}
          </Link>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {extra?.map((x) => (
          <Link key={x.href} href={x.href} className="btn-ghost">
            {x.label}
          </Link>
        ))}
        {next && (
          <Link href={next.href} className="btn">
            {next.label} &rarr;
          </Link>
        )}
      </div>
    </div>
  );
}
