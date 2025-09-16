import { Outlet } from "react-router-dom";
import Header from "./Header";
import { JobProvider } from "../contexts/jobsContext";

function Layout() {
  return (
    <main>
      <Header />
      <Outlet />
    </main>
  );
}

export default Layout;
