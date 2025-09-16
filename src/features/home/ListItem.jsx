import { Link } from "react-router-dom";
import JobLogo from "../../ui/JobLogo";
import Box from "../../ui/Box";

function ListItem({ job = [] }) {
  const {
    id,
    company,
    contract,
    location,
    logo,
    position,
    postedAt,
    logoBackground,
  } = job;

  return (
    <Link to={`/jobs/${id}`} className="inline-block">
      <Box hover={true}>
        <div className="absolute top-0 -translate-y-6">
          <JobLogo
            logo={logo}
            company={company}
            logoBackground={logoBackground}
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[var(--gray)]">
            <span>{postedAt || "Posted At"}</span>
            <span className="text-2xl font-bold">&bull;</span>
            <span>{contract || "Contract"}</span>
          </div>
          <h3 className="truncate font-bold transition-colors duration-300 ease-in-out hover:text-[var(--gray)] focus-visible:text-[var(--gray)]">
            {position || "Position"}
          </h3>
          <span className="text-[var(--gray)]">{company || "Company"}</span>
        </div>
        <h4 className="mt-10 font-semibold text-[var(--primary)]">
          {location || "Location"}
        </h4>
      </Box>
    </Link>
  );
}

export default ListItem;
