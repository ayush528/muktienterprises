import Link from 'next/link';
import { LucideIcon } from 'lucide-react';

interface Props {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  color: string;
}

export default function ServiceCard({ icon: Icon, title, description, href, color }: Props) {
  return (
    <Link href={href} className={`block rounded-xl p-6 text-white transition-opacity hover:opacity-90 ${color}`}>
      <Icon className="mb-3 h-10 w-10 opacity-90" />
      <h3 className="mb-1 text-lg font-bold">{title}</h3>
      <p className="text-sm opacity-80">{description}</p>
      <span className="mt-4 inline-block rounded-lg border border-white/40 px-3 py-1 text-sm font-semibold">
        Book Now →
      </span>
    </Link>
  );
}
