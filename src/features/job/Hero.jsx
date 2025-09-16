import JobLogo from "../../ui/JobLogo";
import Button from "../../ui/Button";
import Box from "../../ui/Box";

function Hero({ job = [] }) {
  const { company, logo, logoBackground, website } = job;

  return (
    <article className="relative z-10 mx-auto max-w-[730px] rounded-lg bg-[var(--card)] px-6 pt-12 pb-10 text-center shadow-md sm:grid sm:grid-cols-[140px_1fr] sm:overflow-hidden sm:p-0">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6 sm:relative sm:left-0 sm:-translate-x-0 sm:-translate-y-0">
        <JobLogo
          logo={`/${logo}`}
          company={company}
          logoBackground={logoBackground}
          type="secondary"
        />
      </div>
      <div className="sm:flex sm:items-center sm:justify-between sm:px-8">
        <div className="mb-6 space-y-2 sm:m-0 sm:space-y-0 sm:text-left">
          <h3 className="font-bold">{company || "Company"}</h3>
          <span className="text-[var(--gray)] lowercase">
            {company || "Company"}.com
          </span>
        </div>
        <a
          href={website ? website : ""}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button type="secondary" centered={true}>
            Company Site
          </Button>
        </a>
      </div>
    </article>
  );
}

export default Hero;
