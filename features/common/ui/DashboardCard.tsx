import Link from "next/link";

export default function DashboardCard({
  title,
  href,
  description,
}: {
  title: string;
  href: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group block rounded-lg border bg-white p-5 shadow-sm transition-all hover:shadow-md dark:bg-primary-black dark:border-primary-ochre/30"
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-primary-black dark:text-primary-gold">
          {title}
        </h2>
        <span className="text-xs text-primary-black/50 dark:text-primary-gold/60 group-hover:text-primary-yellow">
          Ir
        </span>
      </div>
      <p className="text-sm text-primary-black/70 dark:text-primary-gold/70">
        {description}
      </p>
    </Link>
  );
}