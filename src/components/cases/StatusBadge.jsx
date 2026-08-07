function StatusBadge({ status }) {
const colors = {
  New: "bg-blue-500/20 text-blue-400",
  Active: "bg-green-500/20 text-green-400",
  Pending: "bg-yellow-500/20 text-yellow-400",
  Closed: "bg-gray-600/30 text-gray-300",
};

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${colors[status]}`}
    >
      {status}
    </span>
  );
}

export default StatusBadge;