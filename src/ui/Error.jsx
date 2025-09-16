import { useRouteError } from "react-router-dom";
import GoBack from "./GoBack";

function Error() {
  const error = useRouteError();

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-6">
      <h1>You shouldn't be here 😿</h1>
      <p className="italic">{error.data || error.message}</p>
      <GoBack />
    </div>
  );
}

export default Error;
