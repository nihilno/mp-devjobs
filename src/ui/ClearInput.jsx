import { MdClear } from "react-icons/md";
import { useJobs } from "../contexts/jobsContext";

function ClearInput({ field, toRight = "20px" }) {
  const { setFilters } = useJobs();

  function handleClear() {
    setFilters((prev) => ({
      ...prev,
      [field]: "",
    }));
  }

  return (
    <div
      className={`absolute top-0 flex h-full items-center`}
      style={{ right: toRight }}
    >
      <button onClick={handleClear}>
        <MdClear size={24} color="var(--foreground)" />
      </button>
    </div>
  );
}

export default ClearInput;
