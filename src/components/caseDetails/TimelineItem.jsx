function TimelineItem({ event }) {
  const colors = {
    Case: "bg-blue-500",
    Evidence: "bg-green-500",
    Interview: "bg-purple-500",
    Forensics: "bg-orange-500",
    Arrest: "bg-red-500",
  };

  return (
    <div className="relative border-l-2 border-gray-700 pl-8 pb-8">
      <div
        className={`absolute -left-[9px] top-1 h-4 w-4 rounded-full ${colors[event.type]}`}
      />

      <div className="flex items-center justify-between">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold text-white ${colors[event.type]}`}
        >
          {event.type}
        </span>

        <span className="text-sm text-gray-500">
          {event.date} • {event.time}
        </span>
      </div>

      <h3 className="mt-3 text-lg font-semibold text-white">
        {event.title}
      </h3>

      <p className="mt-2 text-gray-300">
        {event.description}
      </p>

      <p className="mt-3 text-sm text-gray-500">
        Officer: {event.officer}
      </p>
    </div>
  );
}

export default TimelineItem;