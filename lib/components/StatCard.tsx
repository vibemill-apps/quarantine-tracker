import { StatCardData } from '@/lib/data';

interface StatCardProps {
  card: StatCardData;
}

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  blue: { bg: 'bg-blue-50', text: 'text-blue-800', border: 'border-blue-200' },
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-200' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-800', border: 'border-amber-200' },
  rose: { bg: 'bg-rose-50', text: 'text-rose-800', border: 'border-rose-200' },
  slate: { bg: 'bg-slate-50', text: 'text-slate-800', border: 'border-slate-200' },
};

export default function StatCard({ card }: StatCardProps) {
  const colors = colorMap[card.color] || colorMap.slate;
  const trendIcon = card.trend === 'up' ? '↑' : card.trend === 'down' ? '↓' : '→';

  return (
    <div className={`rounded-lg border p-4 ${colors.bg} ${colors.border}`}>
      <div className="flex justify-between items-start">
        <p className="text-sm font-medium text-gray-600">{card.label}</p>
        <span className={`text-lg ${colors.text}`}>{trendIcon}</span>
      </div>
      <p className={`text-4xl font-bold mt-1 ${colors.text}`}>{card.value}</p>
      <p className="text-sm text-gray-500 mt-1">{card.sublabel}</p>
    </div>
  );
}