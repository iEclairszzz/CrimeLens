function PriorityBadge({ priority }) {
  const colors = {
    Low: "text-green-400",
    Medium: "text-yellow-400",
    High: "text-orange-400",
    Critical: "text-red-400",
  };

  return (
    <span className={`font-semibold ${colors[priority]}`}>
      {priority}
    </span>
  );
}

export default PriorityBadge;