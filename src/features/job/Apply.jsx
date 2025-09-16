import Box from "../../ui/Box";
import Button from "../../ui/Button";
import Info from "./Info";

function Apply({ job = [] }) {
  const {
    postedAt,
    contract,
    position,
    location,
    description,
    requirements,
    role,
    apply,
    company,
  } = job;

  return (
    <>
      <article className="mx-auto max-w-[730px] rounded-lg bg-[var(--card)] px-6 pt-12 pb-10 shadow-md md:px-10">
        <div className="md:flex md:items-center md:justify-between">
          <div className="self-center">
            <div className="flex items-center gap-2 text-[var(--gray)]">
              <span>{postedAt || "Posted At"}</span>
              <span className="text-2xl font-bold">&bull;</span>
              <span>{contract || "Contract"}</span>
            </div>
            <div className="space-y-3">
              <h3 className="font-bold">{position || "Position"}</h3>
              <h4 className="mb-12 font-semibold text-[var(--primary)] md:mb-0">
                {location || "Location"}
              </h4>
            </div>
          </div>
          <a
            href={apply ? apply : ""}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button full={true}>Apply Now</Button>
          </a>
        </div>
        <Info>{description || "Description"}</Info>
        <Info title="Requirements" data={requirements} ordered={false}>
          {requirements?.content}
        </Info>
        <Info title="What will you do" data={role}>
          {role?.content}
        </Info>
      </article>
      <Box primary={false}>
        <article className="mx-auto max-w-[730px] md:flex md:items-center md:justify-between">
          <div className="hidden space-y-2 md:block">
            <h3 className="font-bold">{position}</h3>
            <span className="text-[var(--gray)]">{company}</span>
          </div>
          <a href={apply ? apply : ""} target="_blank">
            <Button full={true} centered={true}>
              Apply Now
            </Button>
          </a>
        </article>
      </Box>
    </>
  );
}

export default Apply;
