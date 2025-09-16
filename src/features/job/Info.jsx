function Info({ children, title = null, ordered = true, data }) {
  const listItems = data?.items.map((item, i) => <li key={i}>{item}</li>);
  const listStyles =
    "list-inside space-y-4 text-[var(--gray)] marker:text-[var(--primary)]";

  return (
    <article className="mt-12 space-y-6">
      {title && <h3 className="font-bold capitalize">{title}</h3>}
      <p className="text-[var(--gray)]">{children}</p>
      {ordered ? (
        <ol className={`${listStyles} list-decimal marker:font-bold`}>
          {listItems}
        </ol>
      ) : (
        <ul className={`${listStyles} list-disc marker:text-[var(--primary)]`}>
          {listItems}
        </ul>
      )}
    </article>
  );
}

export default Info;
