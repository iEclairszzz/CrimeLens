function NotesCard({ notes }) {
  return (
    <div className="rounded-2xl border border-gray-700 bg-[#1A202C] p-6 shadow-sm">
      <h2 className="mb-5 text-xl font-bold text-white">
        Investigation Notes
      </h2>

      <p className="whitespace-pre-line leading-7 text-gray-300">
        {notes}
      </p>
    </div>
  );
}

export default NotesCard;