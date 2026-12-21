import { Star } from 'lucide-react';
export default function Stars({ value, count }: { value: number; count?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs text-brand-muted" title="Sample rating data">
      <Star size={14} className="fill-amber-400 text-amber-400" /> <b className="text-brand-ink">{value.toFixed(1)}</b>
      {count !== undefined && <span>({count}) <em className="not-italic text-[10px]">sample</em></span>}
    </span>
  );
}
