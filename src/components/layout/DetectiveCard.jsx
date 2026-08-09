// function DetectiveCard() {
//   return (
//     <div className="m-4 rounded-2xl border border-slate-700 bg-slate-800 p-4">
//       <div className="flex items-center gap-3">
//         <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500 text-lg font-bold text-white">
//           A
//         </div>

//         <div>
//           <h3 className="font-semibold text-white">
//             Akash Singh
//           </h3>

//           <p className="text-sm text-slate-400">
//             Lead Investigator
//           </p>

//           <div className="mt-2 flex items-center gap-2 text-xs text-green-400">
//             <div className="h-2 w-2 rounded-full bg-green-400"></div>
//             Online
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default DetectiveCard;

function DetectiveCard() {
  
  return (
    <div
      className="
        mt-4
        mx-6
        mb-10
        flex
        items-center
        gap-4
        rounded-2xl
        border
        border-[var(--border)]
        bg-[var(--bg-card)]
        p-4
        transition-all
        duration-300
        hover:scale-102
        hover:shadow-xl
        hover:bg-[var(--bg-hover)]
        hover:border-[var(--border)]
        cursor-pointer
      "
    >
      {/* Profile Picture */}
      <img
        src="https://i.pravatar.cc/150?img=12"
        alt="Detective"
        className="h-16 w-16 rounded-full border-2 object-cover"
        style={{ borderColor: "var(--border)" }}
      />

      {/* Details */}
      <div>
        <h3 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
                Akash Singh
        </h3>

        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Lead Investigator
        </p>
      </div>
    </div>
  );
}

export default DetectiveCard;
