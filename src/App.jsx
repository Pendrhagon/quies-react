import { useEffect, useState } from "react";
import { LanguageContext } from "./language";
import MeditationPage from "./pages/MeditationPage";
import "./App.css";
import LanguageSelector from "./components/LanguageSelector";

function App() {
  const [language, setLanguage] = useState("it");

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <LanguageSelector />
      <MeditationPage />
      <footer className="author-credit" lang="en">
        Designed and developed by <span>Leonardo Mallozzi</span>
      </footer>
    </LanguageContext.Provider>
  );
}

export default App;
