import { TimelineEvent } from '@/lib/data';

interface TimelineProps {
  events: TimelineEvent[];
}

export default function Timeline({ events }: TimelineProps) {
  return (
    <div className="space-y-4">
      {events.map((event, idx) => (
        <div key={idx} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div className="w-3 h-3 bg-amber-500 rounded-full" />
            {idx < events.length - 1 && <div className="w-0.5 h-full bg-gray-300" />}
          </div>
          <div className="pb-4">
            <p className="text-sm text-gray-500">{event.date}</p>
            <h3 className="font-semibold text-sm">{event.title}</h3>
            <p className="text-sm text-gray-600">{event.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}