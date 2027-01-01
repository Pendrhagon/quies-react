import { createContext, useContext } from "react";

export const LanguageContext = createContext(null);

const messages = {
  it: {
    language: "Lingua",
    intro: "La natura umbra incontra la meditazione.",
    birds: "Cinguettio",
    yes: "Sì",
    no: "No",
    audioError: "Audio non disponibile. Riprova.",
    bellError: "Campana finale non disponibile. Il timer resta attivo.",
    complete: "Meditazione completata",
    remaining: "Tempo rimanente",
    start: "Inizia",
    pause: "Pausa",
    resume: "Riprendi",
    reset: "Ripristina",
    choose: "Scegli il tuo tempo",
    title: "Personalizza durata",
    minutes: "Durata in minuti",
    less: "Diminuisci di un minuto",
    more: "Aumenta di un minuto",
    hint: "Da 1 a 180 minuti",
    apply: "Applica",
    cancel: "Annulla",
    empty: "Inserisci la durata della meditazione.",
    invalid: "Inserisci un numero intero da 1 a 180.",
  },
  en: {
    language: "Language",
    intro: "Where Umbrian nature meets meditation.",
    birds: "Birdsong",
    yes: "On",
    no: "Off",
    audioError: "Audio unavailable. Please try again.",
    bellError: "End bell unavailable. The timer is still active.",
    complete: "Meditation complete",
    remaining: "Time remaining",
    start: "Start",
    pause: "Pause",
    resume: "Resume",
    reset: "Reset",
    choose: "Choose duration",
    title: "Set duration",
    minutes: "Duration in minutes",
    less: "Decrease by one minute",
    more: "Increase by one minute",
    hint: "1 to 180 minutes",
    apply: "Apply",
    cancel: "Cancel",
    empty: "Enter a meditation duration.",
    invalid: "Enter a whole number from 1 to 180.",
  },
};

export function useLanguage() {
  const { language, setLanguage } = useContext(LanguageContext);
  return { language, setLanguage, text: messages[language] };
}
