import { FaSun, FaMoon } from "react-icons/fa";

function ThemeToggle({ dark, setDark }) {
  return (
    <button
      onClick={() => setDark(!dark)}
      className="absolute top-5 left-5 p-2 border rounded-full mt-30"
    >
      {dark ? <FaSun /> : <FaMoon />}
    </button>
  );
}

export default ThemeToggle;