/* =====================================================================
   KOMMENDE VERANSTALTUNGEN & FESTIVALS – hier pflegst du deine Termine
   =====================================================================

   So fügst du eine Veranstaltung hinzu:
   1. Kopiere einen ganzen Block von  {  bis  },  (inklusive Komma).
   2. Füge ihn unter dem letzten Block ein.
   3. Ändere die Texte zwischen den Anführungszeichen "...".

   Wichtig:
   - Datum immer so schreiben: "JJJJ-MM-TT", z. B. "2027-03-14".
   - Vergangene Termine verschwinden automatisch von der Webseite.
   - preis: z. B. "kostenlos", "35 €" oder "auf Spendenbasis".
   - art:   z. B. "Online", "Präsenz" oder "Festival".
   - Den Beispiel-Termin unten (beispiel: true) einfach löschen,
     sobald du echte Termine einträgst.
   ===================================================================== */

const VERANSTALTUNGEN = [
  {
    beispiel: true,
    datum: "2027-02-18",
    uhrzeit: "19:00 – 20:15 Uhr",
    titel: "Online-Gruppenhypnose: Gelassen durch den Alltag",
    art: "Online",
    ort: "Zoom – den Link bekommst du nach der Anmeldung",
    preis: "kostenlos",
    text: "Eine geführte Gruppenhypnose zum Ankommen, Durchatmen und Auftanken – bequem von zu Hause aus."
  },
];

/* Festivals, auf denen man dich persönlich treffen kann.
   Solange die Liste leer ist, steht dort ein Hinweis, dass die
   Termine noch folgen. Beispiel für einen Eintrag:
   { name: "Name des Festivals", datum: "Juli 2027", ort: "Stadt" },
*/
const FESTIVALS = [
];
