import { cases } from "../../data/cases";

import NetworkGraph from "../../components/Network/NetworkGraph";

export default function Network() {
  return (
    <div className="h-[85vh]">
      <NetworkGraph caseData={cases[0]} />
    </div>
  );
}