import { useTranslation } from "react-i18next";
import { FiMoon, FiSun } from "react-icons/fi";

// The saved mode is applied before the page shows by the small script in index.html
const ThemeToggle = ({ className = "" }) => {
  const { t } = useTranslation();

  const toggleTheme = () => {
    const root = document.documentElement;
    const newTheme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = newTheme;
    localStorage.setItem("theme", newTheme);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={t("change_theme")}
      title={t("change_theme")}
      className={`flex shrink-0 rounded-sm justify-center items-center text-primary cursor-pointer bg-[#E3EAE5] ${className}`}
    >
      <FiMoon className="theme-moon" />
      <FiSun className="theme-sun" />
    </button>
  );
};

export default ThemeToggle;
