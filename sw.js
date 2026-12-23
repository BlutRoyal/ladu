// Laoäpi teenustöötaja: hoiab lehe ja skänneri teegi telefonis, et need avaneksid ka ilma võrguta.
// Oma lehe failid: võrgus alati uusim, võrguta salvestatud koopia.
// Skänneri teek (CDN): esimesel korral laaditakse, edaspidi võetakse telefonist.
const VAHEMALU = 'ladu-v90';   // 2.83: auditi pakett 1 (index.html + arvuti.html + server); 2.82: pakkimise töölaua sortimine; 2.81: pakkimise töölaud; 2.80: toote eemaldamine kohalt telefonis, topeltseotud püsikoha lahter arvutis (index.html + arvuti.html + server);   // 2.79: Buumi laoseis kontori arvutist, admin päises „Laoseis Buumist“ (arvuti.html + server);   // 2.78: Töölaua kast Konvertimata (arvuti.html);   // 2.77: välja arvestatakse saatmata nimekirjad, ka komplekteerimata korjenimekirjad (arvuti.html);   // 2.76: poe loendus välja, inventuuri lõpetamine arhiivi (index.html + arvuti.html + server);   // 2.75: valesti loetud ribakoodi kaitse – tundmatu kood kahe kontrolliga, topeltlugemine (index.html + arvuti.html);   // 2.74: poe Exceli Ribakood = Kood, pika koodi eesnullid (index.html + arvuti.html);   // 2.73: inventuuri koondi CSV-s Ribakood (index.html + arvuti.html);   // 2.72: poe Exceli tühi ribakood = kood (index.html + arvuti.html);   // 2.71: inventuuri ⚑ üle lugeda + prinditav leht (arvuti.html);   // 2.70: inventuuri kiirlisamine otsinguga (arvuti.html);   // 2.69: inventuur arvutis – käsitsi muutmine, sorteerimine, lugemata (arvuti.html);   // 2.68: raportis komplekteeritud kaup välja (arvuti.html);   // 2.67: akusääst – kaamera 30 s, tume kate 15 s (index.html + arvuti.html);   // 2.66: skänner loeb ainult kasti seest (index.html + arvuti.html);   // 2.65: inventuur „Jäta asukoht meelde“ (index.html + arvuti.html);   // 2.64: poe loendus Enter koguses + keeldutud nimekiri uuesti (index.html + arvuti.html);   // 2.63: inventuuri seansid kokku liidetuna (arvuti.html);   // 2.62: inventuuri tagasi lükatud read uuesti, seansinupud (index.html + arvuti.html);   // 2.61: inventuuri telefoniseansid arvutis nähtavaks, admin loob seansi telefonis (index.html + arvuti.html);   // 2.60: inventuuris kogus Enteriga (index.html + arvuti.html);   // 2.59: telefoni mälu täis – suurim võtja teates, võõraste lehtede andmed puhastatavad (index.html + arvuti.html);   // 2.58: inventuuris käsitsi kood ei hüppa poole pealt, tundmatu kood koodina (index.html + arvuti.html);   // 2.57: inventuuris pärast asukohta ootab skänner ainult toodet (index.html + arvuti.html);   // 2.56: pakkimisse saatmise vead vormis nähtavaks (index.html + arvuti.html);   // 2.55: lisaribakoodid, Loenduses sidekriipsuga koodi kirjutamine (index.html + arvuti.html + server);   // 2.54: poe loenduse saatmine kiireks, vahed vanas Chrome'is (index.html + arvuti.html + server);   // 2.53: poe inventuur Excelina Buumi, admin telefonis kõik nimekirjad (index.html + arvuti.html);   // 2.52: saatmata muudatused ei kao serveri vea korral, vahed vanas Chrome'is, serveri versiooni kontroll (index.html + arvuti.html + server);   // 2.51: väikepakendi sildid, poole kood = kast (index.html + arvuti.html + server);   // 2.50: nimekirja read Töölaualt (arvuti.html);   // 2.49: pakkimisest väljuv toode (index.html+arvuti.html+server);   // 2.48: sildid ainult mõõtudes olevad kohad (arvuti.html);   // 2.47: sildid mitu rida + tala märge (arvuti.html);   // 2.46: siltide sammu kalibreerimine (arvuti.html);   // 2.45: siltide veerised 8,1/13,3 mm (arvuti.html);   // 2.44: komplekteerimisel „Võtan kohast“ + Vaheta koht + Skänni koht (index.html);   // 2.43: asukohasildid APLI 01226 (arvuti.html);   // 2.42: vahekande pikk kood ilma eesolevate nullideta (arvuti.html);   // 2.41: skänner vanadel Androididel (index.html);   // 2.40: Rida esile = kõik teised read läbipaistvaks (arvuti.html);   // 2.39: mitu pakkimisrida korraga (arvuti.html);   // 2.38: 2.5D vaba pööramine, rida esile, eestvaade (arvuti.html);   // 2.37: kogu nimekiri pakkimise ootele (arvuti.html);   // 2.36b: rea akna z-index;   // 2.36: nimekirja rea parandamine arvutis (arvuti.html + server);   // 2.35: mälu täis parandus (index.html+arvuti.html);   // 2.34: vastuvõtt pakkimisalale (index.html+arvuti.html);   // 2.33: vahekanne pakkimise ootele (arvuti.html);   // 2.32: vasak menüü + paigutamisrežiim (arvuti.html);   // 2.31: Töölaud + menüü (arvuti.html);   // 2.30: pakkimisleht (arvuti.html);   // 2.29: vahekanne linnuke pakkimisse, pesa-küsimus ära;   // VAHEKANNE (2.28);   // NAPILT (2.27);   // UUENDUSED (2.26);   // POELOENDUS (2.25) + PAKKIMINE (2.24): index.html + arvuti.html;   // TAHKE-ALUS (2.22): arvuti.html;   // ASUKOHT+QRLEHT+SEO: ladu-v22 (pystak ja asukoht eraldi: v21); ABI ABI (2.15): uus versioon (arvuti.html: „Miks?“ ja „? Abi“); MADIS (2.14): ladu-v18
const FAILID = ['./', './index.html'];
const LISAFAILID = ['./manifest.json', './ikoon-192.png'];   // puudumine ei takista paigaldust
const CDN = ['cdn.jsdelivr.net', 'unpkg.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VAHEMALU).then(c => c.addAll(FAILID).then(() => c.addAll(LISAFAILID).catch(() => {}))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(k => Promise.all(k.filter(n => n !== VAHEMALU).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);

  if (CDN.includes(url.hostname)) {
    e.respondWith(
      caches.match(e.request).then(r => r || fetch(e.request).then(vastus => {
        if (vastus.ok) { const k = vastus.clone(); caches.open(VAHEMALU).then(c => c.put(e.request, k)); }
        return vastus;
      }))
    );
    return;
  }

  // Google'i päringud lähevad otse (andmed on localStorage'is)
  if (url.origin !== self.location.origin) return;
  const voti = e.request.url.split('?')[0].split('#')[0];
  e.respondWith(
    fetch(e.request)
      .then(vastus => {
        if (vastus.ok) { const koopia = vastus.clone(); caches.open(VAHEMALU).then(c => c.put(voti, koopia)); }
        return vastus;
      })
      .catch(() => caches.match(voti).then(r => r || caches.match('./index.html')))
  );
});
