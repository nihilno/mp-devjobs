import { useJobs } from "../../contexts/jobsContext";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import Spinner from "../../ui/Spinner";
import Hero from "./Hero";
import Apply from "./Apply";
import Empty from "../../ui/Empty";

function Job() {
  const { id } = useParams();
  const { jobs, isLoading } = useJobs();
  const job = jobs.find((job) => job?.id === Number(id));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [id]);

  return (
    <>
      {isLoading ? (
        <Spinner />
      ) : (
        <section className="-translate-y-4 space-y-8 px-5">
          {job?.id && <Hero job={job} />}
          {job?.id && <Apply job={job} />}
          {!job?.id && <Empty />}
        </section>
      )}
    </>
  );
}

export default Job;
