function SummaryCard({ summary }) {
  return (
    <div className="rounded-2xl border border-gray-700 bg-[#1A202C] p-6 shadow-sm">
      <h2 className="mb-5 text-xl font-bold text-white">
        Case Summary
      </h2>

      <p className="leading-7 text-gray-300">
        {summary}
      </p>
    </div>
  );
}

export default SummaryCard;