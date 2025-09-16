function JobLogo({ logo, company, logoBackground, type = "primary" }) {
  return (
    <div
      style={{ backgroundColor: logoBackground }}
      className={`flex h-[50px] w-[50px] items-center justify-center rounded-xl ${type === "primary" ? "" : "sm:h-[140px] sm:w-[140px] sm:rounded-none"} `}
    >
      <img
        src={logo}
        alt={company}
        className={`${type === "primary" ? "" : "sm:w-[80px]"}`}
      />
    </div>
  );
}

export default JobLogo;
