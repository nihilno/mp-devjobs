import { MoonLoader } from "react-spinners";
import Overlay from "./Overlay";

function Spinner() {
  return (
    <Overlay>
      <div className="flex flex-col items-center gap-4">
        <MoonLoader color="var(--primary)" />
        <p className="text-white">Loading data... </p>
      </div>
    </Overlay>
  );
}

export default Spinner;
