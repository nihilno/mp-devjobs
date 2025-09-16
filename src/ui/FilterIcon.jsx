import { FaFilter } from "react-icons/fa6";

function FilterIcon() {
  return (
    <div className="flex aspect-square h-[48px] items-center justify-center rounded-md bg-[var(--background)] transition duration-300 ease-in-out hover:bg-[var(--gray)] hover:shadow-[0_4px_6px_-1px_var(--gray)] focus-visible:bg-[var(--gray)] sm:gap-6 sm:px-5">
      <h4 className="hidden font-semibold sm:block">Filters</h4>
      <FaFilter color="var(--foreground)" size={20} />
    </div>
  );
}

export default FilterIcon;
