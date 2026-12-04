// Probe-Bot für die Live-Abnahme "Automatisch holen bei Git-Push" (Bot-Hosting 13).
// Enthält keine Geheimnisse und verbindet sich mit keinem Dienst; schreibt nur seinen Stand ins Log.
const STAND = 'stand-1';
console.log(`[probe] gestartet mit ${STAND}`);
setInterval(() => console.log(`[probe] lebt (${STAND})`), 60000);
