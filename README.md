<p align="center">
  <img src="./public/favicon.svg" alt="" width="72">
</p>

# QUIES · Natura Umbra

**[Apri la demo su Netlify ↗](https://quies-natura-umbra.netlify.app/)**

QUIES è un timer per la meditazione in italiano e inglese. Puoi iniziare subito una sessione di 10 minuti, scegliere una durata diversa e ascoltare il cinguettio degli uccelli. Alla fine, tre rintocchi ti avvisano che il tempo è trascorso, così puoi tenere gli occhi chiusi durante la meditazione.

Ho realizzato QUIES per il **Project Work di React di start2impact**, nell’ambito del Master in AI e Agenti AI per il Business. Il nome deriva dal latino *quies*, «quiete» o «riposo». Per lo sfondo ho scelto una fotografia che ho scattato sul Monte Cucco. Volevo portare nella pagina un po’ della tranquillità che ritrovo nei boschi umbri durante le mie escursioni.

## Come provare una sessione di un minuto

1. Apri la [demo](https://quies-natura-umbra.netlify.app/), seleziona **Scegli il tuo tempo**, inserisci `1` e premi **Applica**. Il timer mostra `01:00`.
2. Attiva **Cinguettio** e premi **Inizia**. Dopo qualche secondo seleziona **Pausa**. Anche il sottofondo si ferma.
3. Passa a **EN**. Il tempo residuo rimane invariato. Premi **Resume** per riprendere la sessione e torna a **IT** mentre il conto alla rovescia prosegue.
4. Attendi `00:00`. Il cinguettio si interrompe, compare **Meditazione completata** e la campana suona tre volte a intervalli di due secondi.
5. Premi **Ripristina**. Il timer torna a `01:00`, la durata che hai scelto.

Il cinguettio è disattivato all’apertura. Puoi attivarlo o disattivarlo anche durante la sessione. La campana finale funziona in entrambi i casi.

## Dal prototipo alla schermata finale

Nel primo prototipo avevo previsto tre pulsanti per le durate di **5, 10 e 15 minuti**, accanto a un controllo per scegliere liberamente il tempo. Durante le prove mi sono accorto che i pulsanti duplicavano una scelta già disponibile nel controllo personalizzato e rendevano la schermata più affollata.

Ho quindi eliminato i tre pulsanti e mantenuto **10 minuti come durata iniziale**. Chi vuole meditare subito può premere **Inizia**. Chi preferisce una durata diversa può inserire un numero intero da **1 a 180 minuti** oppure regolarlo con i pulsanti + e −. La stessa scelta vale per i comandi della sessione. **Ripristina** compare solo dopo l’avvio, quando c’è effettivamente una sessione da azzerare.

## Tecnologie utilizzate

| Ambito | Strumenti e utilizzo |
| --- | --- |
| Interfaccia | React 19 e JavaScript per i componenti e le interazioni. CSS Flexbox, Grid e media query per adattare la disposizione dei controlli. |
| Stato e lingua | React Hooks per gestire la sessione e Context API per condividere la lingua tra i componenti. |
| Audio | HTML Audio per il cinguettio in loop, Fetch API per caricare la campana e Web Audio API per programmare i rintocchi. |
| Immagini | Due versioni WebP della fotografia per gli schermi stretti e ampi. |
| Sviluppo e pubblicazione | npm per le dipendenze, Vite 8 per sviluppo e build, Git e GitHub per il versionamento, Netlify per la pubblicazione. |

Tutte le interazioni avvengono in una sola schermata, quindi non ho introdotto un sistema di navigazione con React Router. L’app usa file audio locali e non dipende da servizi esterni. Per recuperare il file della campana è sufficiente la Fetch API del browser.

## Struttura del codice

[App.jsx](./src/App.jsx) gestisce la lingua e [MeditationPage.jsx](./src/pages/MeditationPage.jsx) coordina i [componenti dell’interfaccia](./src/components/) e tre custom hook. Ho separato il conteggio del tempo dalla riproduzione audio perché una sessione possa proseguire anche se il browser non riesce a riprodurre un suono.

### Come viene calcolato il tempo residuo

[useTimer](./src/hooks/useTimer.js) calcola l’istante di fine della sessione. Ogni 250 millisecondi confronta quella scadenza con l’ora corrente, letta tramite `Date.now()`. Se il browser ritarda un aggiornamento, al controllo successivo il timer recupera il tempo trascorso.

La pausa conserva i millisecondi residui. Alla ripresa, il timer calcola una nuova scadenza a partire da quel valore. La funzione [formatTime](./src/utils/formatTime.js) si occupa della visualizzazione in minuti e secondi.

### Come vengono gestiti i suoni

- [useForestAudio](./src/hooks/useForestAudio.js) sincronizza il cinguettio con il timer. Se la riproduzione fallisce, l’utente riceve un messaggio nella lingua scelta e può riprovare senza interrompere la meditazione.
- [useEndBell](./src/hooks/useEndBell.js) prepara il contesto audio quando l’utente avvia la sessione. Se il caricamento della campana fallisce, un avviso in italiano o inglese informa chi sta meditando. Il timer continua e il messaggio di fine sessione resta disponibile. Alla scadenza, se la campana è disponibile, l'hook programma i tre rintocchi. Se l’utente ripristina il timer, l’hook annulla quelli ancora in attesa.

### Cambio della lingua

[language.js](./src/language.js) raccoglie i testi italiani e inglesi. Il cambio di lingua aggiorna i comandi, i messaggi di errore, le etichette accessibili, l’attributo `lang` del documento e la traccia WebVTT associata al cinguettio. Il timer e la riproduzione audio conservano il proprio stato.

## Accessibilità e adattamento agli schermi

La [finestra di personalizzazione](./src/components/CustomDurationDialog.jsx) usa l’elemento HTML `<dialog>`. All’apertura il focus passa al campo dei minuti. Le frecce su e giù modificano il valore ed **Esc** chiude la finestra senza salvare le modifiche.

Alla fine della sessione, se il focus era su **Pausa**, passa a **Ripristina**. Se l’utente stava usando il selettore della lingua, il focus rimane lì.

In verticale i comandi compaiono sotto il timer. Sugli smartphone in orizzontale il [layout](./src/App.css) affianca il timer e i comandi per sfruttare la larghezza disponibile. La firma in basso a sinistra lascia spazio al badge di Netlify.

## Ambiente di sviluppo e qualità del codice

Ho lavorato in **Visual Studio Code** con **Prettier** configurato per formattare i file al salvataggio e **SonarQube for IDE** per individuare potenziali problemi durante la scrittura del codice. Il progetto include anche una [configurazione ESLint](./eslint.config.js) con regole per JavaScript, React Hooks e React Refresh.

Ho usato **Chrome DevTools** per controllare il comportamento della pagina a diverse dimensioni dello schermo e **Google Lighthouse** per misurare prestazioni, accessibilità, best practice e SEO.

## Utilizzo consapevole dell’intelligenza artificiale

Durante le diverse fasi del progetto ho utilizzato **ChatGPT di OpenAI (6.3 Astra)**, anche attraverso l’ambiente di lavoro **Codex**, come strumento di supporto all’apprendimento e allo sviluppo, in linea con l’approccio all’utilizzo consapevole dell’intelligenza artificiale approfondito durante il percorso formativo.

Ho impiegato l’IA per il brainstorming iniziale, la prototipazione grafica, il confronto tra differenti soluzioni tecniche, l’approfondimento dei concetti di React, la generazione e revisione di parti del codice, la ricerca e correzione degli errori, la predisposizione dei test automatici e la documentazione del progetto.

Durante lo sviluppo ho valutato le soluzioni proposte attraverso successive prove di funzionamento, apportando modifiche in funzione degli obiettivi progettuali e dell’esperienza d’uso che desideravo offrire.

Un esempio concreto è rappresentato dalla revisione del prototipo iniziale, nel quale avevo previsto la selezione di durate predefinite. Dopo averne valutato l’effettiva utilità, ho deciso di semplificare l’interfaccia mantenendo un unico sistema di personalizzazione della durata.

Ho inoltre verificato il comportamento dell’applicazione attraverso test automatici, analisi del codice, audit Lighthouse e prove manuali su dispositivo reale.

L’intero processo ha rappresentato un’occasione per approfondire anche le modalità di collaborazione tra sviluppatore e intelligenza artificiale, mantenendo la responsabilità delle scelte progettuali e della valutazione dei risultati.

## Avvio in locale

Ho verificato il progetto con Node.js 24 e npm 11. Non servono chiavi API, un file `.env` o un backend dedicato.

```bash
git clone https://github.com/Pendrhagon/quies-react.git
cd quies-react
npm ci
npm run dev
```

Apri nel browser l’indirizzo indicato da Vite. Se hai scaricato lo ZIP da GitHub, estrailo, apri il terminale nella cartella che contiene `package.json` ed esegui gli ultimi due comandi.

### Controlli durante lo sviluppo

| Comando | Funzione |
| --- | --- |
| `npm test` | Esegue tutti i test una volta. |
| `npm run test:watch` | Ripete i test durante lo sviluppo. |
| `npm run test:coverage` | Genera il rapporto di copertura con V8. |
| `npm run lint` | Controlla il codice con ESLint. |
| `npm run build` | Genera la versione di produzione nella cartella `dist/`. |
| `npm run preview` | Avvia l’anteprima locale della build appena generata. |

## Verifiche e pubblicazione

### Test automatici

Ho utilizzato **Vitest**, **React Testing Library** e **jsdom**. I timer simulati permettono di verificare la scadenza senza attendere la durata reale della sessione. I mock audio consentono di riprodurre anche casi di errore, come il mancato caricamento della campana.

| File | Cosa verifica | Test superati |
| --- | --- | ---: |
| [formatTime.test.js](./tests/formatTime.test.js) | Formattazione di minuti e secondi | 6/6 |
| [duration.test.jsx](./tests/duration.test.jsx) | Limiti, valori non validi, pulsanti di regolazione e annullamento | 10/10 |
| [session.test.jsx](./tests/session.test.jsx) | Timer, cambio lingua, focus, gestione degli errori audio e rintocchi | 11/11 |
| **Totale** | | **27/27** |

Prima della consegna ho scaricato nuovamente il progetto da GitHub in formato ZIP, ho estratto i file e ho installato le dipendenze con `npm ci`. Ho poi ripetuto i test automatici e controllato il codice con ESLint. Tutti i 27 test sono stati superati. ESLint e la build di produzione si sono conclusi senza errori.

Ho verificato anche il funzionamento dell'applicazione in Chrome. Durante la pausa ho cambiato lingua e ho controllato che il tempo residuo rimanesse invariato. Ho poi ripreso la sessione e verificato che il ripristino riportasse il timer alla durata scelta.

Il rapporto di copertura generato con V8 ha restituito i seguenti risultati.

| Istruzioni | Rami condizionali | Funzioni | Righe |
| ---: | ---: | ---: | ---: |
| 94,88% | 94,69% | 98,21% | 95,95% (190/198) |

### Google Lighthouse e prove su smartphone

Ho utilizzato Google Lighthouse in Chrome DevTools per valutare prestazioni, accessibilità, best practice e SEO del sito pubblicato. Ho eseguito le verifiche con i profili Mobile e Desktop.

| Categoria | Mobile | Desktop |
| --- | ---: | ---: |
| Prestazioni | 100/100 | 100/100 |
| Accessibilità | 100/100 | 100/100 |
| Best practice | 100/100 | 100/100 |
| SEO | 100/100 | 100/100 |

I punteggi riportati si riferiscono agli audit eseguiti durante lo sviluppo e possono variare tra esecuzioni.

Su uno **Xiaomi Redmi 13** con Chrome ho provato la pagina in verticale e in orizzontale, controllato il cambio di lingua durante la sessione e verificato l’ascolto del cinguettio e dei tre rintocchi finali.

### Pubblicazione

Netlify è collegato al ramo `main` del [repository GitHub](https://github.com/Pendrhagon/quies-react). A ogni push esegue `npm run build` e, se la build riesce, pubblica il contenuto di `dist/` su [quies-natura-umbra.netlify.app](https://quies-natura-umbra.netlify.app/).

## Fotografia e crediti audio

**Fotografia** — Leonardo Mallozzi, Monte Cucco, Umbria, Italia.

**Cinguettio** — [Birds in mixed forest](https://commons.wikimedia.org/wiki/File:Birds_in_mixed_forest.wav) di De Auditieve Dienst, 25 maggio 2014. Registrazione effettuata nel parco nazionale Sallandse Heuvelrug, Paesi Bassi. Ho convertito il WAV in MP3 per QUIES. L’originale e la copia audio sono distribuiti con licenza [CC BY-SA 3.0 NL](https://creativecommons.org/licenses/by-sa/3.0/nl/).

**Campana finale** — [Campana nepalese Full Moon, 346,3 Hz](https://commons.wikimedia.org/wiki/File:Sound_recording_of_a_hand-forged_Nepalese_Full_Moon_singing_bowl_%28346.3_Hz,_F4%29.wav) di JAMBATI eu, 17 novembre 2026, licenza [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Per QUIES ho ridotto il rintocco a 1,6 secondi e preparato un file WAV mono con intensità decrescente.

## Limiti e sviluppi possibili

Ricaricando la pagina si perdono la sessione in corso e le preferenze impostate. Il browser e le funzioni di risparmio energetico del dispositivo possono limitare la riproduzione audio in background.

In futuro vorrei memorizzare la lingua e la durata preferite con `localStorage`, aggiungere altre fotografie dei paesaggi umbri e permettere di regolare separatamente il volume del sottofondo e della campana.

---

**[Leonardo Mallozzi](https://github.com/Pendrhagon)** · Progettazione, sviluppo e fotografia
