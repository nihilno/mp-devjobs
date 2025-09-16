function Button({
  children,
  type = "primary",
  square = false,
  onClick = () => {},
  full = false,
  centered = false,
}) {
  const baseClasses = `${square ? "aspect-square" : "aspect-auto px-8"} 
    ${full ? "w-full max-w-[375px]" : "w-fit"} 
    grid h-[48px] cursor-pointer place-items-center rounded-md font-bold 
    transition-all duration-300 ease-in-out 
    ${centered ? "mx-auto" : ""}`;

  const primaryClasses =
    "bg-[var(--primary)] text-[var(--white)] hover:bg-[var(--violet)] focus-visible:bg-[var(--violet)] hover:shadow-[0_4px_6px_-1px_var(--primary)]";
  const secondaryClasses =
    "bg-[var(--opacity)] text-[var(--primary)] hover:bg-[var(--hover)] focus-visible:bg-[var(--hover)] hover:shadow-[0_4px_6px_-1px_var(--opacity)]";

  return (
    <button
      onClick={onClick}
      className={`${type === "primary" ? primaryClasses : secondaryClasses} ${baseClasses}`}
    >
      {children}
    </button>
  );
}

export default Button;
