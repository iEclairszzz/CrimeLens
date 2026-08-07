// function TabNavigation({ activeTab, setActiveTab }) {
//   const tabs = [
//     "Overview",
//     "Timeline",
//     "Suspects",
//     "Evidence",
//     "Network Graph",
//   ];

//   return (
//     <div className="flex flex-wrap gap-3 border-b border-gray-700">

//       {tabs.map((tab) => (

//         <button
//           key={tab}
//           onClick={() => setActiveTab(tab)}
//           className={`px-5 py-3 text-sm font-semibold transition

//           ${
//             activeTab === tab
//               ? "border-b-2 border-amber-500 text-amber-400"
//               : "text-gray-400 hover:text-white"
//           }`}
//         >
//           {tab}
//         </button>

//       ))}

//     </div>
//   );
// }

// export default TabNavigation;

import {
  ClipboardList,
  Clock3,
  Users,
  FolderOpen,
  Share2,
} from "lucide-react";

function TabNavigation({
  activeTab,
  setActiveTab,
  caseData,
}) {
  const tabs = [
    {
      name: "Overview",
      icon: ClipboardList,
    },
    {
      name: "Timeline",
      icon: Clock3,
      count: caseData.timeline.length,
    },
    {
      name: "Suspects",
      icon: Users,
      count: caseData.suspects.length,
    },
    {
      name: "Evidence",
      icon: FolderOpen,
      count: caseData.evidence.length,
    },
    {
      name: "Network Graph",
      icon: Share2,
    },
  ];

  return (
    <div className="flex flex-wrap gap-3">
      {tabs.map((tab) => {
        const Icon = tab.icon;

        return (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition ${
              activeTab === tab.name
                ? "bg-amber-500 text-black"
                : "bg-[#1A202C] text-gray-300 hover:bg-[#2A3344]"
            }`}
          >
            <Icon size={17} />

            <span>{tab.name}</span>

            {tab.count !== undefined && (
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  activeTab === tab.name
                    ? "bg-black/20"
                    : "bg-gray-700"
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default TabNavigation;