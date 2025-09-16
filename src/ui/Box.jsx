function Box({ children, centered = false, primary = true, hover = false }) {
  return (
    <article
      className={`relative z-10 mx-auto rounded-lg bg-[var(--card)] shadow-md ${centered ? "text-center" : "text-left"} -0" : ""} ${primary ? "px-6 pt-12 pb-10 md:px-10" : "p-5 md:px-10"} ${hover ? "transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-xl focus-visible:-translate-y-1 focus-visible:shadow-xl" : ""}`}
    >
      {children}
    </article>
  );
}

export default Box;
