// Réglages communs de la page mosquée et de l'affiche.
// La clé « anon » de Supabase est publique (elle est déjà dans l'app) : elle ne permet que de lire.
window.QAMAT = {
  supabaseUrl: 'https://qckjmohrdlnxbyfufxwf.supabase.co',
  supabaseAnonKey: 'COLLER_ICI_LA_CLE_ANON',
  // Adresse publique de ce dossier (sans « / » final), utilisée dans le QR code.
  siteUrl: 'https://abdelilahouardi6-sys.github.io/qamat-mosquees',
  appScheme: 'masjidi://',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.abjare.masjidi',
  appStoreUrl: null,
};

// Lecture d'une mosquée et de son horaire d'iqama en vigueur aujourd'hui.
window.loadMosque = async function loadMosque(id) {
  const c = window.QAMAT;
  const headers = { apikey: c.supabaseAnonKey, Authorization: 'Bearer ' + c.supabaseAnonKey };
  const d = new Date();
  const today = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const enc = encodeURIComponent(id);
  const [mRes, sRes] = await Promise.all([
    fetch(c.supabaseUrl + '/rest/v1/mosques?select=id,name,address,city&id=eq.' + enc, { headers }),
    fetch(
      c.supabaseUrl + '/rest/v1/iqama_schedules?select=*&mosque_id=eq.' + enc +
        '&schedule_date=lte.' + today + '&order=schedule_date.desc&limit=1',
      { headers }
    ),
  ]);
  if (!mRes.ok) throw new Error('HTTP ' + mRes.status);
  const mosque = (await mRes.json())[0] || null;
  const schedule = sRes.ok ? (await sRes.json())[0] || null : null;
  return { mosque, schedule };
};

// Id de la mosquée : « ?id=… » ou « #… ».
window.mosqueIdFromUrl = function mosqueIdFromUrl() {
  const q = new URLSearchParams(location.search).get('id');
  const h = decodeURIComponent(location.hash.replace(/^#/, ''));
  const id = (q || h || '').trim();
  return /^[0-9a-zA-Z-]{6,64}$/.test(id) ? id : null;
};
