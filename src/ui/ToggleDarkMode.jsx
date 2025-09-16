import { IoIosMoon } from "react-icons/io";
import { IoSunny } from "react-icons/io5";
import { useTheme } from "../contexts/themeContext";

function ToggleDarkMode() {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <article className="flex items-center gap-3">
      <IoSunny color="var(--white)" size={20} />
      <label className="switch">
        <input
          type="checkbox"
          checked={darkMode}
          onChange={() => setDarkMode((prev) => !prev)}
        />
        <span className="slider"></span>
      </label>
      <IoIosMoon color="var(--white)" size={20} />
    </article>
  );
}

export default ToggleDarkMode;
