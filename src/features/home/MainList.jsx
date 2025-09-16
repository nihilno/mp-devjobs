import { useState, useEffect, useRef } from "react";
import { useJobs } from "../../contexts/jobsContext";
import ListItem from "./ListItem";
import Button from "../../ui/Button";
import Spinner from "../../ui/Spinner";
import Form from "../../ui/Form";
import Overlay from "../../ui/Overlay";
import Empty from "../../ui/Empty";

function MainList() {
  const { isLoading, formIsExpanded, setFormIsExpanded, filteredJobs } =
    useJobs();
  const formRef = useRef(null);

  const [expand, setExpand] = useState(6);
  const visibleJobs = filteredJobs.slice(0, expand);

  function handleExpand() {
    setExpand((prev) => prev + 6);
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        formIsExpanded &&
        formRef.current &&
        !formRef.current.contains(event.target)
      ) {
        setFormIsExpanded(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [formIsExpanded, setFormIsExpanded]);

  return (
    <>
      {isLoading ? (
        <Spinner />
      ) : (
        <section className="fluid relative space-y-12 px-5 pb-16 md:px-0">
          <div className="mx-auto grid max-w-[380px] grid-cols-[repeat(auto-fit,minmax(275px,1fr))] gap-y-12 md:max-w-[700px] md:gap-x-4 md:gap-y-18 xl:max-w-[1100px]">
            {visibleJobs.map((job, i) => (
              <ListItem job={job} key={job?.id || i} />
            ))}
            {visibleJobs.length === 0 && <Empty utilitary={false} />}
          </div>

          {expand < filteredJobs.length && (
            <Button onClick={handleExpand} centered={true}>
              Load More
            </Button>
          )}

          {formIsExpanded && (
            <>
              <Overlay />
              <div ref={formRef}>
                <Form />
              </div>
            </>
          )}
        </section>
      )}
    </>
  );
}

export default MainList;
