import { PiEmptyBold } from "react-icons/pi";
import GoBack from "./GoBack";

function Empty({ utilitary = true }) {
  return (
    <div
      className={`fixed top-1/2 left-1/2 flex -translate-x-1/2 translate-y-1/2 flex-col items-center gap-6 md:text-xl ${utilitary ? "mt-40" : ""}`}
    >
      <PiEmptyBold size={56} color="var(--primary)" />
      <p className="text-center">
        <span> Nothing here yet</span>
        {!utilitary && (
          <span>
            — <span className="text-[var(--primary)]">change</span> your search
            or filters to see results
          </span>
        )}
      </p>
      {utilitary && <GoBack />}
    </div>
  );
}

export default Empty;
