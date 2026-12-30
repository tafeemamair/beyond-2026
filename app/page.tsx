import records from "@/data/milestones.json";
import {validateArchive} from "@/lib/archive";
import Archive from "@/components/archive";

export default function Page() {
  if (!validateArchive(records)) throw new Error("Invalid archive data");
  return <Archive records={records} />;
}
