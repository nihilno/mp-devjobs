import { createContext, useContext, useEffect, useState } from "react";

const JobContext = createContext();

function JobProvider({ children }) {
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formIsExpanded, setFormIsExpanded] = useState(false);

  useEffect(() => {
    async function fetchJobs() {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch("/data.json");
        if (!response.ok)
          throw new Error(`Something went wrong. Status: ${response.status}`);

        const data = await response.json();
        setJobs(data);
      } catch (err) {
        setError(err.message || "Unknown error");
      } finally {
        setIsLoading(false);
      }
    }

    fetchJobs();
  }, []);

  const [filters, setFilters] = useState({
    title: "",
    location: "",
    fullTimeOnly: false,
  });

  const filteredJobs = jobs.filter((job) => {
    const matchesTitle =
      !filters.title ||
      job.position.toLowerCase().includes(filters.title.toLowerCase());

    const matchesLocation =
      !filters.location ||
      job.location.toLowerCase().includes(filters.location.toLowerCase());

    const matchesContract =
      !filters.fullTimeOnly || job.contract === "Full Time";

    return matchesTitle && matchesLocation && matchesContract;
  });

  return (
    <JobContext.Provider
      value={{
        jobs,
        error,
        isLoading,
        formIsExpanded,
        setFormIsExpanded,
        filteredJobs,
        filters,
        setFilters,
      }}
    >
      {children}
    </JobContext.Provider>
  );
}

function useJobs() {
  const context = useContext(JobContext);
  if (!context) throw new Error("useJobs must be used within JobProvider");
  return context;
}

//eslint-disable-next-line
export { JobProvider, useJobs };
