// import { useParams } from "react-router-dom";
// import { useState } from "react";

// import { cases } from "../../data/cases";

// import CaseHeader from "../../components/caseDetails/CaseHeader";
// import AssignedPersonnelCard from "../../components/caseDetails/AssignedPersonnelCard";
// import TabNavigation from "../../components/caseDetails/TabNavigation";

// import Overview from "../../components/caseDetails/Overview";

// import Timeline from "../../components/caseDetails/Timeline";

// import Suspects from "../../components/caseDetails/Suspects";

// import Evidence from "../../components/caseDetails/Evidence";

// import Network from "../../pages/Cases/Network";

// function CaseDetails() {
//   const { id } = useParams();

//   const [activeTab, setActiveTab] = useState("Overview");

//   const caseData = cases.find(
//     (item) => item.id === Number(id)
//   );

//   if (!caseData) {
//     return (
//       <div className="p-8 text-white">
//         Case not found.
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 p-8">

//       <CaseHeader caseData={caseData} />

//       <AssignedPersonnelCard
//         personnel={caseData.assignedPersonnel}
//       />

//       <div className="sticky top-16 z-40 -mx-6 mb-8 border-y border-gray-700 bg-[#111827]/95 px-6 py-4 shadow-lg backdrop-blur-md">
//   <TabNavigation
//     activeTab={activeTab}
//     setActiveTab={setActiveTab}
//     caseData={caseData}
//   />
// </div>

//       {activeTab === "Overview" && (
//   <Overview caseData={caseData} />
// )}

// {activeTab === "Timeline" && (
//   <div className="rounded-2xl border border-dashed border-gray-700 p-16 text-center text-gray-500">
//     {activeTab === "Timeline" && (
//   <Timeline timeline={caseData.timeline} />
// )}
//   </div>
// )}

// {activeTab === "Suspects" && (
//   <Suspects suspects={caseData.suspects} />
// )}

// {activeTab === "Evidence" && (
//   <Evidence evidence={caseData.evidence} />
// )}

// {activeTab === "Network Graph" && (
//   <Network />
// )}

//     </div>
//   );
// }

// export default CaseDetails;
import NetworkGraph from "../../components/Network/NetworkGraph";
import { useParams } from "react-router-dom";
import { useState } from "react";

import { cases } from "../../data/cases";

import CaseHeader from "../../components/caseDetails/CaseHeader";
import AssignedPersonnelCard from "../../components/caseDetails/AssignedPersonnelCard";
import TabNavigation from "../../components/caseDetails/TabNavigation";

import Overview from "../../components/caseDetails/Overview";

import Timeline from "../../components/caseDetails/Timeline";

import Suspects from "../../components/caseDetails/Suspects";

import Evidence from "../../components/caseDetails/Evidence";


function CaseDetails() {
  const { id } = useParams();

  const [activeTab, setActiveTab] = useState("Overview");

  const caseData = cases.find(
    (item) => item.id === Number(id)
  );

  if (!caseData) {
    return (
      <div className="p-8 text-white">
        Case not found.
      </div>
    );
  }

  return (
    <div className="space-y-6 p-8">

      <CaseHeader caseData={caseData} />

      <AssignedPersonnelCard
        personnel={caseData.assignedPersonnel}
      />

      <div className="sticky top-16 z-40 -mx-6 mb-8 border-y border-gray-700 bg-[#111827]/95 px-6 py-4 shadow-lg backdrop-blur-md">
  <TabNavigation
    activeTab={activeTab}
    setActiveTab={setActiveTab}
    caseData={caseData}
  />
</div>

      {activeTab === "Overview" && (
  <Overview caseData={caseData} />
)}

{activeTab === "Timeline" && (
  <div className="rounded-2xl border border-dashed border-gray-700 p-16 text-center text-gray-500">
    {activeTab === "Timeline" && (
  <Timeline timeline={caseData.timeline} />
)}
  </div>
)}

{activeTab === "Suspects" && (
  <Suspects suspects={caseData.suspects} />
)}

{activeTab === "Evidence" && (
  <Evidence evidence={caseData.evidence} />
)}

{activeTab === "Network Graph" && (
  <NetworkGraph caseData={caseData} />
)}

    </div>
  );
}

export default CaseDetails;