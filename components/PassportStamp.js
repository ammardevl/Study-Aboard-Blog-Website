import { BadgeCheck } from 'lucide-react';

export default function PassportStamp({ label = 'Verified', className = '' }) {
  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full bg-brass-50 text-brass-700 font-semibold tracking-wide ${className}`}
    >
      <BadgeCheck className="w-3.5 h-3.5" strokeWidth={2.25} />
      {label}
    </div>
  );
}
