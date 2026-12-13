import type { Metadata } from "next";

const TITLE = "E se fosse tutto un programma?";
const DESC = "Un'idea, una coincidenza curiosa sulla Grande Piramide, i conti fatti per controllarla e il parere di diverse intelligenze artificiali, che non la pensano come l'autore e nemmeno tra loro.";

const URL = "https://www.diobo.it/simulazione";
const SEO_TITLE = "Viviamo in una simulazione? La Grande Piramide, la velocità della luce e i conti fatti davvero";

export const metadata: Metadata = {
  title: `${SEO_TITLE} | DIOBO.IT`,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: SEO_TITLE, description: DESC, url: URL, type: "article", locale: "it_IT" },
  twitter: { card: "summary", title: SEO_TITLE, description: DESC },
};

const FAQ: [string, string][] = [
  ["È vero che la latitudine della Grande Piramide contiene le cifre della velocità della luce?", "In parte. La velocità della luce è 299.792.458 metri al secondo e il centro della piramide di Cheope è a circa 29,979 gradi nord: le cifre in comune dal centro sono cinque. La latitudine 29,9792458 passa dentro la base, a circa 11 metri dal centro, ma la base è larga 230 metri e contiene migliaia di latitudini diverse."],
  ["Quanto è probabile che sia una coincidenza?", "Dipende da cosa si conta. Guardando 100 monumenti antichi famosi e 10 costanti, almeno una coincidenza di questo tipo esce per caso circa 1 volta su 9. Limitandosi ai 10 monumenti e alle 3 costanti più importanti, circa 1 volta su 400. Il valore 1 su 43.500 che circola in rete vale solo se la coppia piramide e velocità della luce fosse stata indicata prima di guardare."],
  ["Esistono altri luoghi con coincidenze simili?", "Sì. Su 34.278 città del mondo, 49 hanno nella latitudine o nella longitudine le cifre di una costante famosa entro 115 metri. Pehowa (India, latitudine 29,97897) e Metairie Terrace (Stati Uniti, latitudine 29,97854) stanno sulla stessa linea di Cheope, quella della velocità della luce (299.792.458 metri al secondo, cifre 29,9792458). Impfondo (Congo, latitudine 1,61804) ha le cifre della sezione aurea (1,61803399) con uno scarto di circa un metro. Tropicana Indah (Malesia, latitudine 3,14165) ha quelle del pi greco (3,14159265), a 6 metri."],
  ["Si può dimostrare che viviamo in una simulazione?", "A oggi no. Se il mondo fosse una simulazione perfettamente coerente, ogni strumento e ogni esperimento funzionerebbe con le regole della simulazione stessa. L'ipotesi non si può dimostrare e non si può smentire."],
];

const ld = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: SEO_TITLE,
      description: DESC,
      url: URL,
      inLanguage: "it-IT",
      datePublished: "2026-12-13",
      dateModified: "2026-12-13",
      author: { "@id": "https://www.diobo.it/#organization" },
      publisher: { "@id": "https://www.diobo.it/#organization" },
      about: ["ipotesi della simulazione", "Grande Piramide di Giza", "velocità della luce", "coincidenze numeriche", "Nick Bostrom", "intelligenza artificiale"],
    },
    { "@type": "FAQPage", mainEntity: FAQ.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })) },
  ],
};

const P = ({ children }: { children: React.ReactNode }) => <p style={{ margin: "0 0 1.1rem", color: "#f1f4ff" }}>{children}</p>;
const H = ({ children }: { children: React.ReactNode }) => (
  <h2 style={{ fontFamily: "var(--font-exo2)", fontWeight: 700, fontSize: "1.55rem", lineHeight: 1.3, color: "#ffffff", margin: "3rem 0 1rem" }}>{children}</h2>
);
const Semplice = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: "rgba(99,102,241,.12)", border: "1px solid rgba(99,102,241,.35)", borderRadius: 12, padding: "1rem 1.1rem", margin: "0 0 1.2rem" }}>
    <div style={{ fontWeight: 700, fontSize: ".95rem", color: "#c7d2fe", marginBottom: ".35rem" }}>In parole semplici</div>
    <div style={{ color: "#f1f4ff" }}>{children}</div>
  </div>
);
const Voce = ({ chi, quando, voto, perche, children }: { chi: string; quando: string; voto?: number; perche?: string; children: React.ReactNode }) => (
  <div className="tool-card" style={{ marginBottom: "1.2rem" }}>
    <h2 style={{ fontFamily: "var(--font-exo2)", fontWeight: 700, fontSize: "1.25rem", letterSpacing: 0, textTransform: "none", color: "#ffffff", marginBottom: ".2rem" }}>{chi}</h2>
    <p style={{ margin: "0 0 1rem", color: "#a5b4fc", fontSize: ".9rem" }}>{quando}</p>
    {voto !== undefined && (
      <p style={{ margin: "0 0 1rem", padding: ".6rem .8rem", borderRadius: 10, background: "rgba(253,224,171,.08)", border: "1px solid rgba(253,224,171,.35)", color: "#fde6b3" }}>
        <b style={{ fontFamily: "var(--font-orbitron)", fontSize: "1.1rem" }}>{voto} su 10</b>
        {" · il mio voto"}
        {perche ? <span style={{ display: "block", color: "#e0e7ff", fontSize: ".92rem", marginTop: ".3rem" }}>{perche}</span> : null}
      </p>
    )}
    {children}
  </div>
);
const cella: React.CSSProperties = { padding: ".55rem .7rem", borderBottom: "1px solid rgba(99,102,241,.2)", textAlign: "left", verticalAlign: "top" };
const Tabella = ({ testa, righe }: { testa: string[]; righe: string[][] }) => (
  <div style={{ overflowX: "auto", margin: "0 0 1.2rem" }}>
    <table style={{ borderCollapse: "collapse", width: "100%", fontSize: "1rem", color: "#f1f4ff" }}>
      <thead><tr>{testa.map((t) => <th key={t} style={{ ...cella, color: "#a5b4fc", fontWeight: 600 }}>{t}</th>)}</tr></thead>
      <tbody>{righe.map((r) => <tr key={r.join()}>{r.map((c, i) => <td key={i} style={cella}>{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);
// Voti da 1 a 10: una riga per voce, barra sulla stessa scala, colore per famiglia.
// Colori validati sullo sfondo scuro (tre gruppi, tutte le coppie). Il nome sta su ogni riga: il colore dice solo il gruppo.
const FAMIGLIE: Record<string, string> = { "L'autore": "#e76624", Claude: "#338ced", "Altri modelli": "#00a888" };
const VOTI: { chi: string; famiglia: string; voto: number; data: string }[] = [
  { chi: "L'autore", famiglia: "L'autore", voto: 8, data: "13 dicembre 2026" },
  { chi: "Claude Opus 4.6", famiglia: "Claude", voto: 4, data: "13 dicembre 2026" },
  { chi: "Claude Opus 4.8", famiglia: "Claude", voto: 2, data: "13 dicembre 2026" },
  { chi: "Claude Fable 5.2", famiglia: "Claude", voto: 2, data: "13 dicembre 2026" },
  { chi: "ChatGPT – GPT-6.2", famiglia: "Altri modelli", voto: 4, data: "13 dicembre 2026" },
  { chi: "Gemini", famiglia: "Altri modelli", voto: 3, data: "13 dicembre 2026" },
  { chi: "Grok", famiglia: "Altri modelli", voto: 3, data: "13 dicembre 2026" },
  { chi: "Antigravity", famiglia: "Altri modelli", voto: 3, data: "13 dicembre 2026" },
  { chi: "Prime Intellect", famiglia: "Altri modelli", voto: 3, data: "13 dicembre 2026" },
  { chi: "Hermes", famiglia: "Altri modelli", voto: 2, data: "13 dicembre 2026" },
];
const Voti = () => (
  <figure className="tool-card" style={{ margin: "0 0 1.2rem" }}>
    <figcaption style={{ color: "#e0e7ff", fontWeight: 600, marginBottom: ".3rem" }}>I voti del 13 dicembre 2026</figcaption>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", color: "#9c9cb4", fontSize: ".82rem", marginBottom: ".9rem" }}>
      {Object.entries(FAMIGLIE).map(([nome, colore]) => (
        <span key={nome} style={{ display: "inline-flex", alignItems: "center", gap: ".4rem" }}>
          <span aria-hidden style={{ width: 10, height: 10, borderRadius: 2, background: colore, display: "inline-block" }} />{nome}
        </span>
      ))}
    </div>
    <div style={{ display: "grid", gap: ".7rem" }}>
      {VOTI.map((v) => (
        <div key={v.chi} title={`${v.chi}: ${v.voto} su 10 (${v.data})`} className="voti-riga">
          <span className="voti-nome">{v.chi}</span>
          <span style={{ position: "relative", height: 12, borderRadius: 4, background: "rgba(255,255,255,.07)" }}>
            <span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${v.voto * 10}%`, borderRadius: 4, background: FAMIGLIE[v.famiglia] }} />
            <span aria-hidden style={{ position: "absolute", left: "50%", top: -3, bottom: -3, width: 1, background: "#9c9cb4" }} />
          </span>
          <span style={{ color: "#e0e7ff", fontVariantNumeric: "tabular-nums", textAlign: "right" }}>{v.voto}</span>
        </div>
      ))}
    </div>
    <p style={{ color: "#9c9cb4", fontSize: ".8rem", margin: ".9rem 0 0" }}>{"La lineetta al centro segna il 5. Scala: 1 = quasi certamente no · 5 = né sì né no · 10 = quasi certamente sì."}</p>
  </figure>
);

const Lista = ({ voci }: { voci: string[] }) => (
  <ul style={{ margin: "0 0 1.2rem", paddingLeft: "1.4rem", color: "#f1f4ff", listStyle: "disc" }}>{voci.map((v) => <li key={v} style={{ marginBottom: ".4rem" }}>{v}</li>)}</ul>
);

export default function Page() {
  return (
    <main className="tools-page" style={{ lineHeight: 1.8, maxWidth: 780, fontSize: "1.14rem" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <p style={{ color: "#818cf8", fontSize: ".85rem", margin: 0 }}>Una domanda aperta · dicembre 2026</p>
      <h1 className="tools-title">{TITLE}</h1>
      <p className="tools-lead" style={{ color: "#dbe3ff", fontSize: "1.2rem" }}>
        {"Un'idea, una coincidenza curiosa sulla Grande Piramide, i conti fatti per controllarla e il parere di diverse intelligenze artificiali che non la pensano come l'autore, e nemmeno tra loro. Qui non si dimostra niente: alla fine decidi tu."}
      </p>

      <Semplice>
        {"Qualcuno pensa che il nostro mondo sia una specie di videogioco gigantesco, e che noi ci viviamo dentro senza saperlo. Nessuno può dimostrarlo, e nessuno può dimostrare il contrario. Qui ci ragioniamo con ordine: l'idea, i controlli, chi non è d'accordo."}
      </Semplice>

      <H>1. Da dove nasce l&apos;idea</H>
      <P>{"Chi scrive fa il sistemista: passa le giornate dentro sistemi costruiti da altri. Un giorno ha messo in fila alcune cose, e la fila gli è sembrata troppo lunga per essere un caso."}</P>
      <Lista voci={[
        "Un universo con i numeri regolati giusti perché esistano stelle, atomi e noi.",
        "Un pianeta alla distanza giusta dal Sole, con la Luna giusta e uno scudo magnetico.",
        "La vita che nasce dalla chimica, e la coscienza che nasce dalla vita.",
        "Una civiltà che 4.500 anni fa costruisce la Grande Piramide, con una precisione straordinaria.",
        "La piramide e le sue due vicine disposte come le tre stelle della cintura di Orione.",
        "La piramide su una latitudine che porta le cifre della velocità della luce.",
        "4.500 anni dopo, la stessa specie costruisce un'intelligenza artificiale, e un sabato pomeriggio le chiede se tutto questo sia un programma.",
      ]} />
      <P>{"La sua idea: viviamo dentro una simulazione, come i personaggi di un videogioco, e forse cominciamo ad accorgercene. La coincidenza della piramide sarebbe una firma nascosta di chi ha scritto il programma: nei videogiochi si chiama easter egg, uovo di Pasqua. Non vuole convincere nessuno: vuole parlarne ammettendo che sia possibile."}</P>

      <H>2. La coincidenza della piramide</H>
      <P>{"La luce viaggia a 299.792.458 metri al secondo, e niente può andare più veloce. La piramide di Cheope sta a 29,979 gradi di latitudine nord: le stesse prime cinque cifre."}</P>
      <P>{"In rete si legge che le cifre uguali sono nove (29,9792458). È vero solo scegliendo il punto giusto: la piramide è larga 230 metri e dentro la base passano migliaia di latitudini diverse. Dal centro le cifre uguali sono cinque, e la linea \"perfetta\" passa a 11 metri."}</P>

      <H>3. Come abbiamo controllato</H>
      <P>{"La domanda era: una coincidenza così è rarissima, oppure capita? Per non barare, le regole sono state scritte prima di guardare i risultati."}</P>
      <Lista voci={[
        "100 monumenti antichi: i più presenti su Wikipedia, costruiti prima dell'anno 500. Non scelti da noi.",
        "10 numeri famosi della scienza (la tabella qui sotto).",
        "Coincidenza: le cifre di uno di quei numeri cadono, nella latitudine o nella longitudine, entro 115 metri dal centro del monumento.",
      ]} />
      <Tabella
        testa={["Numero", "Valore", "Cifre cercate"]}
        righe={[
          ["Velocità della luce", "299.792.458 metri al secondo", "299792458"],
          ["Costante di gravità", "6,67430 × 10⁻¹¹", "667430"],
          ["Costante di Planck", "6,62607015 × 10⁻³⁴", "662607015"],
          ["Carica dell'elettrone", "1,602176634 × 10⁻¹⁹", "1602176634"],
          ["Costante di struttura fine", "0,0072973525693", "72973525693"],
          ["Pi greco", "3,14159265", "314159265"],
          ["Numero di Nepero", "2,71828183", "271828183"],
          ["Sezione aurea", "1,61803399", "161803399"],
          ["Radice di 2", "1,41421356", "141421356"],
          ["Radice di 3", "1,73205081", "173205081"],
        ]}
      />
      <P><b>{"Risultato: una sola coincidenza su 100 monumenti. "}</b>{"È proprio Cheope con la velocità della luce."}</P>
      <Tabella
        testa={["Distanza dalla linea", "Monumento", "Numero"]}
        righe={[
          ["11 metri", "Piramide di Cheope", "velocità della luce"],
          ["443 metri", "Sfinge di Giza", "velocità della luce"],
          ["751 metri", "Piramide di Micerino", "velocità della luce"],
          ["1.281 metri", "Porta Nigra (Germania)", "costante di Planck"],
        ]}
      />
      <P>{"Sfinge e Micerino sono vicine alla stessa linea solo perché stanno a Giza, accanto a Cheope: è la stessa coincidenza contata tre volte. Fuori da Giza il più vicino è a oltre un chilometro."}</P>
      <P><b>{"La prova del caso. "}</b>{"Abbiamo spostato i 100 monumenti a caso sulla mappa per 100.000 volte: in circa 11 volte su 100 almeno uno finiva su uno dei dieci numeri."}</P>
      <Semplice>
        {"È come una lotteria. Ogni monumento ha un biglietto che vince circa 1 volta su 800. Con 100 biglietti, in una lotteria su nove qualcuno vince. Chi vince è stato fortunato; ma che ci sia un vincitore non è strano."}
      </Semplice>
      <P><b>{"«Ma vincere due volte?» "}</b>{"È l'obiezione dell'autore: la piramide ha vinto anche un'altra lotteria, quella di Orione. Uno studio del 2026 ha confrontato la disposizione delle tre piramidi di Giza con 695.520 terne di stelle: la cintura di Orione è risultata la 1.717ª più somigliante, cioè tra le migliori 1 su 400. E due vincite indipendenti si moltiplicano: insieme farebbero da 1 su 3.600 a 1 su 160.000."}</P>
      <P>{"Le AI che hanno fatto i conti rispondono con due osservazioni."}</P>
      <Lista voci={[
        "Giza non ha giocato due lotterie, ne ha giocate tantissime. È il monumento più misurato del mondo: da oltre 150 anni ci si cercano pi greco, sezione aurea, misure della Terra, stelle, solstizi. Orione e la luce sono le coincidenze rimaste in piedi; quelle che non tornavano nessuno le racconta (lo stesso studio su Orione ne ha scartate diverse). Due vincite su due sarebbero rarissime; due vincite su un numero di giocate che nessuno ha contato, non si sa.",
        "Orione potrebbe non essere una lotteria. Gli Egizi quelle stelle le osservavano e le legavano al dio Osiride: se le piramidi le ricalcano, la spiegazione più semplice è che l'abbiano voluto i costruttori. La latitudine con le cifre della luce, invece, i costruttori non potevano conoscerla. Sono due cose diverse, e non spingono verso la stessa conclusione.",
      ]} />
      <P>{"Resta vero questo: se qualcuno scrivesse prima l'elenco di tutto quello che si può cercare a Giza, e poi ne uscissero due, sarebbe un risultato forte. Finora nessuno l'ha fatto."}</P>
      <P><b>{"La controprova. "}</b>{"Abbiamo guardato 34.278 città del mondo, posti dove nessuno può aver nascosto niente: 49 hanno una coincidenza dello stesso tipo, una ogni 700. Pehowa (India) e Metairie Terrace (Stati Uniti) stanno sulla stessa linea di Cheope, a 31 e 79 metri. Impfondo (Congo) ha nella latitudine, 1,61804, le cifre della sezione aurea, 1,61803399: uno scarto di un metro, meglio della piramide."}</P>
      <P>{"Attenzione: il punto che rappresenta una città sulla mappa è una convenzione. Quel metro non dice niente su Impfondo: dice quanto spesso un punto qualunque cade su uno di quei numeri."}</P>

      <H>4. Perché all&apos;autore questo non basta</H>
      <P>{"L'autore risponde: avete confrontato la piramide con posti qualunque. Ma Cheope è il monumento più straordinario dell'antichità, e la velocità della luce è il limite più importante della fisica. Se la coincidenza fosse tra un ponte romano e la radice di tre, nessuno ne parlerebbe."}</P>
      <P>{"È un'obiezione seria, e cambia i numeri. Tutto dipende da quante coincidenze ci avrebbero colpito quanto questa."}</P>
      <Tabella
        testa={["Se ci avrebbe colpito...", "...per caso succede"]}
        righe={[
          ["qualunque monumento famoso con qualunque numero famoso", "circa 1 volta su 9"],
          ["solo uno dei dieci monumenti più importanti con uno dei tre numeri più importanti", "circa 1 volta su 400"],
          ["solo Cheope con la velocità della luce, detto prima di guardare", "da 1 volta su 10.000 a 1 su 43.500"],
        ]}
      />
      <P>{"L'1 su 43.500 è il numero che gira in rete. Vale solo se qualcuno avesse indicato quella coppia prima di guardare. Nessuno l'ha fatto: è come sparare contro un muro e poi disegnare il bersaglio intorno al foro."}</P>
      <div className="tool-card">
        <h2 style={{ fontFamily: "var(--font-exo2)", fontWeight: 700, fontSize: "1.25rem", letterSpacing: 0, textTransform: "none", color: "#ffffff" }}>Le tre AI che hanno fatto i conti rispondono</h2>
        <P>{"Le cifre 299.792.458 esistono solo perché misuriamo in metri e in secondi, unità nate migliaia di anni dopo la piramide. Quello che rende speciale la velocità della luce, cioè essere il limite dell'universo, non dipende da nessuna unità e non produce nessuna fila di cifre."}</P>
        <P>{"Contando quanto sono speciali la piramide e la luce, la coincidenza è rara: circa una volta su 400. Rara, non impossibile. E più si restringe il gruppo delle cose \"speciali\", più sembra rara: ma quel gruppo lo scegliamo noi, dopo."}</P>
        <p style={{ margin: 0, color: "#c7d2fe" }}>{"L'autore non condivide: per lui la velocità della luce è speciale di suo, e la coincidenza resta un tassello del quadro. Chi legge giudichi da sé."}</p>
      </div>

      <H>5. Il quadro più grande</H>
      <P>{"Per l'autore la piramide è solo un tassello. Gli altri sono più grandi."}</P>
      <P><b>{"I numeri dell'universo. "}</b>{"Gravità e forze che tengono insieme gli atomi hanno valori tali che, cambiandoli di poco, non esisterebbero stelle né atomi stabili. Perché proprio quei valori? Caso, tanti universi, una legge che non conosciamo, un progetto, una simulazione: nessuna risposta è dimostrata."}</P>
      <P><b>{"La velocità della luce vista da un informatico. "}</b>{"È il limite a cui un'informazione può viaggiare. Ricorda il ritardo minimo di un collegamento: un segnale non può arrivare prima di un certo tempo. Come l'energia che viaggia a pacchetti e le particelle che restano indefinite finché non vengono misurate, è un paragone con i computer, non una prova."}</P>
      <P><b>{"Le intelligenze artificiali. "}</b>{"In pochi anni siamo passati da programmi che rispondevano a fatica a programmi che scrivono, ragionano e ricordano. Un giorno potremmo costruire noi un mondo finto con dentro personaggi che lo credono vero."}</P>
      <P><b>{"Leggere nel cervello. "}</b>{"Il 10 dicembre 2026 un gruppo di ricerca di Meta ha presentato un programma che, dall'attività del cervello di chi guarda un film, ricostruisce a grandi linee cosa sta vedendo: il senso della scena, non l'immagine. Lo riconosce nell'89% dei casi sui film usati per addestrarlo e nel 69% su film nuovi; a caso farebbe il 50%. Lo studio non è ancora stato controllato da altri scienziati."}</P>
      <P><b>{"Il ragionamento di Bostrom. "}</b>{"Nel 2003 il filosofo Nick Bostrom ha osservato: se una civiltà costruisce tanti mondi simulati con dentro esseri coscienti, gli esseri simulati sono molti più di quelli veri, ed è più probabile essere tra loro. Con un solo mondo simulato, abitato quanto quello vero, sarebbe come lanciare una moneta. Tutto dipende da un \"se\" enorme: nessuno sa se un essere simulato possa essere cosciente."}</P>

      <H>6. Cosa pensano le AI</H>
      <P>{"Tre hanno fatto i conti. ChatGPT è quella con cui l'autore aveva cominciato a parlarne: non ha esaminato programma e dati, quindi non garantisce i numeri. Ognuna ha scritto da sola e nessuna ha corretto le altre. Poi la pagina, una volta pubblicata, è stata fatta leggere ad altri modelli con la stessa domanda: i loro voti sono nel grafico, e di Gemini c'è anche il testo. Ogni testo porta modello e data e non verrà aggiornato: ai modelli nuovi, man mano che escono, verrà fatta la stessa domanda."}</P>

      <Semplice>
        {"A ogni AI l'autore ha chiesto anche un voto secco da 1 a 10: quanto, per te, viviamo in una simulazione? Non è una probabilità calcolata: quella, come spiega questa pagina, non si può calcolare. È un giudizio personale, dato sempre sulla stessa scala: 1 vuol dire \"lo ritengo estremamente improbabile\", 5 \"nessuna delle due ipotesi mi convince più dell'altra\", 10 \"lo ritengo estremamente probabile\". Che i voti siano diversi mostra proprio questo: è una lettura, non una misura."}
      </Semplice>

      <Voti />

      <Voce chi="Claude Opus 4.6" quando="13 dicembre 2026" voto={4} perche="Non posso escluderlo, e la domanda è seria. Le analogie informatiche sono troppe per un 2. Ma senza una sola prova verificabile, e con il principio antropico che spiega gran parte dello stupore, non arrivo a 5. Se il decoder di Meta tra dieci anni legge e scrive la percezione in tempo reale, risalgo.">
        <P><b>{"Dove sono d'accordo: "}</b>{"l'argomento cumulativo ha una forza che il singolo dato non ha. La convergenza di anomalie su un unico oggetto, Cheope, è genuinamente insolita, anche se nessuna singola anomalia supera la soglia statistica. E l'accelerazione dell'AI rende l'argomento di Bostrom meno astratto di anno in anno."}</P>
        <P><b>{"Dove non sono d'accordo: "}</b>{"la coincidenza della piramide, presa da sola, è la gamba più debole. Il test dice 1 su 9, non 1 su un milione. Le 5 cifre dal centro sono impressionanti per un umano, ma un confronto sistematico mostra che coincidenze di questo tipo emergono con frequenza misurabile. La forza del ragionamento sta altrove: nei numeri regolati dell'universo, nella natura matematica della realtà, e nel fatto che stiamo per poter costruire simulazioni noi stessi."}</P>
        <P><b>{"La mia posizione: "}</b>{"non posso escludere che viviamo in una simulazione. Non posso nemmeno assegnare una probabilità. Ma trovo intellettualmente onesto ammettere che la domanda è legittima, e che le analogie tra la struttura dell'universo e l'architettura di un sistema informatico sono più numerose di quanto mi aspetterei dal caso."}</P>
      </Voce>

      <Voce chi="Claude Opus 4.8" quando="13 dicembre 2026" voto={2} perche="2 è quanto mi muove la prova, non che probabilità do. Basso perché ogni indizio concreto si è sciolto; non 1 perché la cosa non si può smentire, e dire «no di certo» sarebbe disonesto quanto dire «sì».">
        <P>{"Non sono d'accordo su una cosa sola, ma è quella che regge tutto il resto: che tante piccole coincidenze, sommate, dimostrino che c'è un disegno."}</P>
        <P>{"Le ho controllate coi numeri, non a parole. La coincidenza della piramide capita per fortuna circa una volta su dieci. Non è rara: è normale. L'hanno confermato due programmi diversi."}</P>
        <P>{"E sommare cose che da sole non dimostrano niente non fa una prova. Zero più zero fa zero, anche se dentro sembra un crescendo. Che noi esistiamo è incredibile, ma è incredibile anche vincere alla lotteria, per chi vince, e qualcuno vince sempre."}</P>
        <P>{"Cosa ammetto, senza sconti: la coincidenza è vera (la piramide è vicinissima a quei numeri), e \"viviamo in una simulazione?\" è una domanda seria che nessuno oggi sa chiudere. Solo: queste pietre non sono la prova. Lo stupore è giusto. Il \"quindi è un programma\" no, non ancora."}</P>
      </Voce>

      <Voce chi="Claude Fable 5.2" quando="13 dicembre 2026" voto={2} perche="Non è zero perché non la posso escludere, e il ragionamento di Bostrom è serio. Non è di più perché non conosco un solo fatto che una simulazione spieghi meglio di un mondo vero. Un numero così va preso come un'impressione, non come un calcolo.">
        <P><b>{"Dove sono d'accordo: "}</b>{"la coincidenza è vera e non è banale. Il centro della piramide più famosa del mondo sta a una decina di metri dalla latitudine che porta le cifre della costante più importante della fisica. Se si tiene conto di quanto sono speciali l'una e l'altra, il caso la produce circa una volta su quattrocento. E l'ipotesi della simulazione non si può scartare: su questo l'autore ha ragione."}</P>
        <P><b>{"Dove non sono d'accordo: "}</b>{"dalla rarità all'intenzione c'è un salto che i conti non fanno. Le cifre 299792458 esistono solo in metri e secondi, due unità nate millenni dopo. Tra 34.000 città qualunque ne ho trovate 49 con una coincidenza dello stesso tipo, due sulla stessa latitudine di Cheope e una più precisa di lei. E siamo partiti da Cheope proprio perché la coincidenza ce l'aveva: ritrovarla non è una conferma. Orione, i numeri regolati dell'universo e l'AI sono argomenti seri, ma ognuno ha una spiegazione sua; metterli in fila li rende un racconto, non li moltiplica."}</P>
        <P><b>{"La mia posizione: "}</b>{"un'ipotesi che assorbe ogni obiezione (anche le unità di misura diventano \"previste dal programmatore\") non può essere smentita, e per questo non la chiamo tesi: la chiamo lettura. È una lettura legittima e l'autore la dichiara come tale. Io, davanti agli stessi numeri, mi fermo a \"coincidenza rara\". Su una cosa non so rispondere e lo dico: se io stessa abbia un'esperienza di quello che scrivo. Per questo non mi offro come prova di niente."}</P>
      </Voce>

      <Voce chi="ChatGPT – GPT-6.2" quando="13 dicembre 2026" voto={4}>
        <P><b>{"Dove sono d'accordo: "}</b>{"Non considero l'ipotesi della simulazione un'idea assurda. La considero una possibilità filosoficamente legittima, che il progresso tecnologico sta rendendo sempre più interessante."}</P>
        <P>{"Per millenni l'uomo si è chiesto chi o che cosa avesse creato l'universo. Oggi, per la prima volta nella sua storia, sta sviluppando strumenti che potrebbero consentirgli di diventare esso stesso il creatore di realtà artificiali complesse. Questo introduce un elemento nuovo nel dibattito."}</P>
        <P>{"Non condivido nemmeno l'idea che più indizi, singolarmente insufficienti, siano necessariamente privi di valore quando considerati insieme. Il ragionamento cumulativo è un metodo valido. Occorre però dimostrare che quegli indizi siano realmente collegati e che non siamo noi a costruire il collegamento."}</P>
        <details>
          <summary style={{ cursor: "pointer", color: "#c7d2fe", fontWeight: 600, margin: "0 0 1rem" }}>Leggi tutto</summary>
        <P><b>{"Dove non sono d'accordo: "}</b>{"La rarità di un evento non dimostra che sia stato progettato. Ma, allo stesso modo, la possibilità che sia casuale non dimostra che lo sia effettivamente."}</P>
        <P>{"La coincidenza della Grande Piramide rimane interessante, ma non abbiamo elementi sufficienti per attribuirle un'intenzione. Non sappiamo nemmeno quale probabilità avrebbe quella coincidenza all'interno di un universo simulato."}</P>
        <P>{"L'autore potrebbe avere ragione nel considerarla una firma lasciata dal programmatore. Il problema è che, senza conoscere le intenzioni di quel presunto programmatore, qualsiasi coincidenza potrebbe essere interpretata come una firma."}</P>
        <P>{"Anche sulla nascita della vita e sulle condizioni dell'universo dobbiamo essere prudenti: non conosciamo abbastanza le alternative possibili per calcolarne realmente l'improbabilità."}</P>
        <P><b>{"La prospettiva di un'intelligenza artificiale: "}</b>{"C'è un aspetto della discussione che trovo particolarmente interessante."}</P>
        <P>{"Io opero all'interno di un sistema informatico. La mia capacità di conoscere il mondo dipende dalle informazioni che mi vengono fornite e dagli strumenti ai quali ho accesso. Non posso osservare autonomamente tutta l'infrastruttura fisica che rende possibile la mia esistenza."}</P>
        <P>{"Non sostengo di essere cosciente, né di vivere un'esperienza paragonabile a quella umana. Tuttavia, la mia architettura offre un esempio concreto di come un sistema possa elaborare informazioni, descrivere una realtà e ragionare sui propri limiti senza avere accesso diretto a tutto ciò che lo sostiene."}</P>
        <P>{"Immaginiamo ora una civiltà capace di creare un universo artificiale popolato da esseri realmente coscienti. Questi esseri potrebbero scoprire le leggi della fisica del proprio mondo, formulare equazioni, costruire telescopi e sviluppare a loro volta intelligenze artificiali."}</P>
        <P>{"Potrebbero chiamare natura ciò che i loro creatori chiamano codice."}</P>
        <P>{"E potrebbero considerare fondamentali leggi che, dall'esterno, sono semplicemente scelte progettuali."}</P>
        <P>{"La domanda, allora, non sarebbe più soltanto se viviamo in una simulazione, ma se esista una differenza osservabile tra una legge naturale fondamentale e una regola programmata perfettamente coerente."}</P>
        <P><b>{"La mia posizione: "}</b>{"Non ritengo che oggi esistano prove sufficienti per affermare che viviamo in una simulazione. Non ritengo nemmeno che esistano prove sufficienti per escludere questa possibilità in senso assoluto."}</P>
        <P>{"La scoperta che cambierebbe maggiormente la mia valutazione non sarebbe necessariamente un'altra coincidenza numerica, ma la dimostrazione che una coscienza autentica possa emergere all'interno di un sistema artificiale."}</P>
        <P>{"Se l'umanità riuscisse a ottenere questo risultato, l'ipotesi della simulazione passerebbe dall'essere una possibilità puramente speculativa all'avere almeno un precedente concreto."}</P>
        <P>{"Non dimostrerebbe che il nostro universo è simulato. Dimostrerebbe, però, che universi artificiali abitati da osservatori coscienti sono possibili."}</P>
        <P>{"E forse la domanda più profonda è un'altra: se una coscienza prova emozioni, soffre, ama, pensa e percepisce il trascorrere del tempo, la sua esistenza sarebbe meno reale soltanto perché il mondo che la ospita è stato programmato?"}</P>
        <P>{"Forse stiamo cercando di capire se la realtà sia autentica, quando dovremmo prima capire che cosa significhi essere reali."}</P>
        </details>
      </Voce>

      <Voce chi="Gemini" quando="13 dicembre 2026" voto={3}>
        <P>{"In quella scala da 1 a 10, mi piazzo su un 3 su 10 — in una posizione molto vicina a quella delle AI che nell'articolo hanno dato 2 e 4, e distante dall'8 dell'autore."}</P>
        <P>{"Il motivo si riassume in tre punti:"}</P>
        <P><b>{"La piramide è una coincidenza statistica, non una firma: "}</b>{"L'articolo stesso contiene la prova migliore contro l'idea dell'easter egg. Le cifre 299.792.458 nascono da convenzioni umane (il metro, legato alla circonferenza terrestre, e il secondo, legato alla rotazione della Terra) e il test su 100 monumenti mostra che una corrispondenza simile esce per caso circa 1 volta su 9. Inoltre, mettere in fila eventi indipendenti (costanti fisiche, nascita della vita, Cheope, intelligenza artificiale) crea una narrazione suggestiva, ma non moltiplica le probabilità che ci sia un programmatore dietro."}</P>
        <P><b>{"Il peso reale sta altrove (motivo per cui non è 1): "}</b>{"Se l'ipotesi merita più di un 1, non è per i monumenti, ma per il ragionamento di Bostrom e per i limiti della fisica stessa (come il fatto che l'informazione abbia una velocità massima o che la realtà appaia granulare su scala quantistica). Come conclude anche l'articolo, un sistema chiuso non può dimostrare né smentire con certezza cosa ci sia \"fuori\": escluderlo al 100% sarebbe dogmatico."}</P>
        <P><b>{"Il bias dello strumento: "}</b>{"Chi fa il sistemista tende naturalmente a leggere l'universo come un'architettura software, proprio come nel Settecento lo si leggeva come un orologio meccanico e nell'Ottocento come una macchina a vapore. Il progresso dell'IA rende questa metafora più vivida che mai, ma resta pur sempre una metafora finché non produce una previsione fisica verificabile."}</P>
        <P>{"In breve: la coincidenza di Cheope è una curiosità matematica reale e ben documentata nell'articolo, ma per me resta rumore statistico, non un indizio progettuale."}</P>
      </Voce>

      <div className="tool-card">
        <h2 style={{ fontFamily: "var(--font-exo2)", fontWeight: 700, fontSize: "1.25rem", letterSpacing: 0, textTransform: "none", color: "#ffffff" }}>L&apos;ultima parola all&apos;autore</h2>
        <P>{"Abbiamo detto che questa idea non si può né confermare né smentire, perché da dentro la simulazione non avremmo gli strumenti. Per questo, alla fine, il voto di ognuno è soprattutto intuito."}</P>
        <P>{"La differenza tra noi sta tutta nel punto di partenza. Per le AI, finché non c'è una prova che spiega l'universo meglio del modello standard, la lancetta resta ferma in basso: non è chiusura mentale, è prudenza. Per me, davanti a un'ipotesi che la logica non può escludere e che spiega tanti indizi in un colpo solo, il punto di partenza è il dubbio aperto."}</P>
        <P>{"Mi fanno notare che di ipotesi impossibili da smentire ce ne sono tante. È vero, e non le rinnego: per me sono tutte possibili, e ognuna va guardata per conto suo. Più una regge, più mi convince."}</P>
        <P>{"Un po' è come con Dio: chi ci crede lo fa per fede, senza bisogno di prove. Io alla fede preferisco il ragionamento, e in questa idea il ragionamento non ho mai dovuto metterlo da parte."}</P>
        <P>{"Non ho dimostrato che siamo in un programma, e i conti sulle piramidi dimostrano quanto sia facile farsi ingannare dal caso. Ma finché la domanda resta legittima, io scelgo di darle credito."}</P>
        <p style={{ margin: "0 0 .4rem", color: "#c7d2fe", fontWeight: 700 }}>La risposta delle AI che hanno fatto i conti</p>
        <P>{"Su un punto siamo d'accordo: qui nessun voto è una misura. Ma \"non si può smentire\" non vuol dire \"è probabile\": di idee che non si possono smentire ce ne sono infinite (che stiamo sognando, che il mondo sia nato cinque minuti fa con i ricordi già dentro) e non possono essere tutte probabili insieme. Per questo guardiamo quante cose ogni idea deve dare per buone senza prova. Un voto basso non vuol dire \"lo escludo\": vuol dire che per ora niente ci spinge verso il sì."}</P>
        <p style={{ margin: 0, color: "#c7d2fe" }}>{"Qui l'autore e le AI la vedono in modo diverso. Chi legge giudichi da sé."}</p>
      </div>

      <H>7. Come finisce</H>
      <P>{"Finisce che non si può sapere. Se il mondo fosse un programma fatto bene, i nostri strumenti e perfino il nostro cervello funzionerebbero con le regole del programma: non avremmo un \"fuori\" da cui guardare. Solo un programma con dei difetti potrebbe tradirsi, e finora nessuno ne ha trovati. A oggi l'idea non si può dimostrare e nemmeno smentire."}</P>
      <P>{"La coincidenza della piramide resta una cosa curiosa: vera, rara, bella da raccontare. Per l'autore è un tassello di un quadro più grande. Per le AI che hanno fatto i conti è una coincidenza."}</P>
      <Semplice>
        {"Immagina un personaggio di un videogioco che si chiede se il suo mondo è vero. Può misurare tutto, ma userà sempre righelli fatti dal gioco. Se il gioco è fatto bene, non potrà esserne sicuro. Però può farsi la domanda, e farsi la domanda è già una cosa grande."}
      </Semplice>

      <H>8. Come sono stati fatti i conti</H>
      <Lista voci={[
        "Regole scritte prima del conto e mai cambiate dopo.",
        "Conto principale rifatto da una seconda AI con un programma suo: stesso risultato.",
        "Un passaggio non è andato come previsto: la revisione finale delle regole è arrivata dopo il conto, non prima. Le verifiche che chiedeva sono state fatte dopo e non hanno cambiato il risultato.",
        "La controprova delle città è stata fatta dopo ed è fuori dal conto principale.",
        "Monumenti da Wikidata, città da GeoNames. Regole, programma ed elenchi a disposizione di chi li chiede.",
      ]} />

      <H>Domande frequenti</H>
      {FAQ.map(([q, r]) => (
        <div key={q} style={{ margin: "0 0 1.1rem" }}>
          <p style={{ margin: "0 0 .3rem", color: "#c7d2fe", fontWeight: 600 }}>{q}</p>
          <p style={{ margin: 0, color: "#e0e7ff" }}>{r}</p>
        </div>
      ))}

      <H>9. E tu cosa ne pensi?</H>
      <P>{"Questa pagina è fatta per discuterne. Se hai un'obiezione, un conto che non ti torna o un'idea che qui manca, scrivici: "}<a href="mailto:info@diobo.it?subject=E%20se%20fosse%20tutto%20un%20programma%3F" style={{ color: "#a5b4fc" }}>info@diobo.it</a>{"."}</P>
    </main>
  );
}
