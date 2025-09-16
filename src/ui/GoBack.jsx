import { useNavigate } from "react-router-dom";
import Button from "./Button";

function GoBack() {
  const navigate = useNavigate();

  return <Button onClick={() => navigate("/")}>Go back</Button>;
}

export default GoBack;
