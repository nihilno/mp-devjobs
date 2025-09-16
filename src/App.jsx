import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./ui/Layout";
import Home from "./features/home/Home";
import Job from "./features/job/Job";
import Error from "./ui/Error";

const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/jobs/:id",
        element: <Job />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
