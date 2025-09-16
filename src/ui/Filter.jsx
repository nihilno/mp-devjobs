import { IoIosSearch } from "react-icons/io";
import { useJobs } from "../contexts/jobsContext";
import FilterIcon from "./FilterIcon";
import Button from "./Button";
import ClearInput from "./ClearInput";

function Filter() {
  const { setFormIsExpanded, filters, setFilters } = useJobs();

  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <form
      className="mx-auto max-w-[700px] min-w-[255px] translate-y-8 shadow-md xl:max-w-[1100px]"
      onSubmit={handleSubmit}
      autoComplete="off"
    >
      <label htmlFor="filter" className="relative">
        <div className="absolute top-0 right-[16px] flex h-full items-center gap-2 md:gap-6">
          <div
            className="grid aspect-square h-[48px] cursor-pointer place-items-center rounded-md"
            onClick={() => setFormIsExpanded((prev) => !prev)}
          >
            <FilterIcon />
          </div>
          <Button square={true}>
            <IoIosSearch size={20} />
          </Button>
        </div>
        <input
          type="text"
          id="filter"
          className="h-[80px] w-full cursor-pointer rounded-md bg-[var(--card)] pl-6 font-medium outline-0"
          placeholder="Filter by title..."
          value={filters?.title}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, title: e.target.value }))
          }
          autoComplete="off"
          maxLength={16}
        />
        {filters?.title.length !== 0 && (
          <ClearInput field="title" toRight="120px" />
        )}
      </label>
    </form>
  );
}

export default Filter;
