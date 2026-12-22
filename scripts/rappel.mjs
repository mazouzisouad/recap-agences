// Rappel du soir (lancé par .github/workflows/rappel.yml).
import fs from 'node:fs';
const cfg = {};
for (const [, k, v] of fs.readFileSync(new URL('../config.js', import.meta.url), 'utf8').matchAll(/(\w+):\s*"([^"]*)"/g)) cfg[k] = v;
const base = (process.env.FIRESTORE_URL || 'https://firestore.googleapis.com/v1') + `/projects/${cfg.projectId}/databases/(default)/documents`;
const paris = new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hour12: false, weekday: 'short' });
const p = Object.fromEntries(paris.formatToParts(new Date()).map(x => [x.type, x.value]));
const date = `${p.year}-${p.month}-${p.day}`, heure = +p.hour;
if (!process.env.FORCER && heure !== 20) { console.log(`Il est ${heure} h à Paris : pas de rappel à cette heure-ci.`); process.exit(0); }
if (!process.env.FORCER && new Date(`${date}T12:00:00Z`).getUTCDay() === 0) { console.log('Dimanche : pas de rappel.'); process.exit(0); }
const lire = async url => { const r = await fetch(`${url}${url.includes('?') ? '&' : '?'}key=${cfg.apiKey}`); return { ok: r.ok, status: r.status, json: r.ok ? await r.json() : null }; };
const ag = await lire(`${base}/recap_agences?pageSize=100`);
if (!ag.ok) throw new Error(`Lecture des agences impossible (${ag.status}) : les règles Firebase sont-elles à jour ?`);
const agences = (ag.json.documents || []).map(d => ({ id: d.name.split('/').pop(), nom: d.fields?.nom?.stringValue || d.name.split('/').pop(), ordre: +(d.fields?.ordre?.integerValue ?? 99) })).sort((a, b) => a.ordre - b.ordre);
const manquent = [];
for (const a of agences) {
  const r = await lire(`${base}/recap_envois/${encodeURIComponent(a.id + '_' + date)}`);
  if (r.status === 404) manquent.push(a.nom);
  else if (!r.ok) throw new Error(`Lecture impossible pour ${a.nom} (${r.status})`);
}
if (!manquent.length) { console.log(`${date} : toutes les agences ont envoyé leur récap, pas de notification.`); process.exit(0); }
const titre = 'Récap du soir manquant';
const texte = `${manquent.join(' et ')} n'${manquent.length > 1 ? 'ont' : 'a'} pas encore envoyé ${manquent.length > 1 ? 'leur' : 'son'} récap ce soir.`;
console.log(`${date} : ${texte}`);
if (process.env.ESSAI) process.exit(0);
const n = await fetch(`https://ntfy.sh/${process.env.CANAL}`, { method: 'POST', body: texte, headers: { Title: encodeURIComponent(titre).length === titre.length ? titre : '=?UTF-8?B?' + Buffer.from(titre).toString('base64') + '?=', Tags: 'warning', Click: 'https://mazouzisouad.github.io/recap-agences/', Priority: 'high' } });
if (!n.ok) throw new Error(`Envoi de la notification impossible (${n.status})`);
