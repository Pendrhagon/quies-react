import { useLanguage } from "../language";
import "../styles/LanguageSelector.css";

function LanguageSelector() {
  const { language, setLanguage, text } = useLanguage();

  return (
    <fieldset className="language-selector" aria-label={text.language}>
      <button
        type="button"
        lang="it"
        aria-label="IT · Italiano"
        aria-pressed={language === "it"}
        onClick={() => setLanguage("it")}
      >
        IT
      </button>
      <span aria-hidden="true">|</span>
      <button
        type="button"
        lang="en"
        aria-label="EN · English"
        aria-pressed={language === "en"}
        onClick={() => setLanguage("en")}
      >
        EN
      </button>
    </fieldset>
  );
}

export default LanguageSelector;
