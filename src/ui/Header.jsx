import { NavLink, useLocation } from "react-router-dom";
import ToggleDarkMode from "./ToggleDarkMode";
import Logo from "../assets/logo.svg";
import Filter from "./Filter";
import { useJobs } from "../contexts/jobsContext";

function Header() {
  const location = useLocation();
  const showFilter = !location.pathname.startsWith("/jobs/");
  const { setFilters } = useJobs();

  function handleLogoClick() {
    setFilters({
      title: "",
      location: "",
      fullTimeOnly: false,
    });
  }

  return (
    <header className="mx-auto h-[136px] bg-[var(--violet)] bg-[url('/assets/small/bg-pattern-header.svg')] bg-cover bg-center bg-no-repeat px-5 pt-8 md:bg-transparent md:bg-[url('/assets/medium/bg-pattern-header.svg')] xl:bg-[url('/assets/big/bg-pattern-header.svg')]">
      <div className="mx-auto flex w-full items-center justify-between xl:max-w-[1100px]">
        <NavLink to="/" onClick={handleLogoClick}>
          <img src={Logo} alt="Logo" />
        </NavLink>
        <ToggleDarkMode />
      </div>
      {showFilter && <Filter />}
    </header>
  );
}

export default Header;
