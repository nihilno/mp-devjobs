import { FaLocationDot } from "react-icons/fa6";
import Button from "./Button";
import { useJobs } from "../contexts/jobsContext";
import ClearInput from "./ClearInput";

function Form() {
  const { filters, setFilters, setFormIsExpanded } = useJobs();

  function handleSubmit(e) {
    e.preventDefault();
    setFormIsExpanded(false);
  }

  return (
    <form
      className="fixed top-0 left-1/2 z-1000 flex w-[calc(100%-40px)] max-w-[380px] -translate-x-1/2 translate-y-55 flex-col rounded-md bg-[var(--card)] pb-6 shadow-2xl"
      onSubmit={handleSubmit}
      autoComplete="off"
    >
      <label
        htmlFor="location"
        className="relative flex items-center border-b border-[var(--border)]"
      >
        <FaLocationDot
          color="var(--primary)"
          size={24}
          className="absolute left-[16px]"
        />
        <input
          type="text"
          placeholder="Filter by location..."
          id="location"
          className="h-[80px] w-full cursor-pointer rounded-md bg-[var(--card)] pl-12 font-medium outline-0"
          value={filters?.location}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, location: e.target.value }))
          }
          autoComplete="off"
          maxLength={24}
        />
        {filters?.location.length !== 0 && <ClearInput field="location" />}
      </label>

      <div className="mt-5 flex w-full flex-col gap-5 px-5">
        <label
          htmlFor="fullTime"
          className="flex cursor-pointer items-center gap-3 select-none"
        >
          <input
            type="checkbox"
            id="fullTime"
            className="custom-checkbox"
            checked={filters?.fullTimeOnly}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                fullTimeOnly: e.target.checked,
              }))
            }
          />
          <span className="text-lg font-bold">Full Time Only</span>
        </label>

        <Button full={true} centered={true}>
          Search
        </Button>
      </div>
    </form>
  );
}

export default Form;
