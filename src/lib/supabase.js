import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
// Support both publishable key (new format) and anon key (legacy format)
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabaseServiceKey = import.meta.env.VITE_SUPABASE_SERVICE_KEY;

export const isSupabaseConfigured =
  supabaseUrl &&
  supabaseAnonKey &&
  supabaseUrl !== 'https://your-project-id.supabase.co' &&
  supabaseUrl !== '' &&
  supabaseAnonKey !== 'your-anon-public-key' &&
  supabaseAnonKey !== '';

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export const supabaseAdmin = isSupabaseConfigured && supabaseServiceKey && supabaseServiceKey !== supabaseAnonKey
  ? createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
        storageKey: 'sb-admin-auth-token'
      }
    })
  : supabase;

// ─── Local IndexedDB Video Storage (offline fallback) ───────────────────────
const LOCAL_VIDEO_PREFIX = 'local-video://';
const IDB_NAME = 'portfolio-local-videos';
const IDB_STORE = 'videos';

const openIDB = () => new Promise((resolve, reject) => {
  const req = indexedDB.open(IDB_NAME, 1);
  req.onupgradeneeded = (e) => {
    e.target.result.createObjectStore(IDB_STORE);
  };
  req.onsuccess = (e) => resolve(e.target.result);
  req.onerror = (e) => reject(e.target.error);
});

const saveToIDB = async (file) => {
  const db = await openIDB();
  const id = `local_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(file, id);
    tx.oncomplete = () => resolve(`${LOCAL_VIDEO_PREFIX}${id}`);
    tx.onerror = (e) => reject(e.target.error);
  });
};

/** Check if a URL is a local IndexedDB video (new or legacy format) */
export const isLocalVideo = (url) =>
  typeof url === 'string' && (url.startsWith(LOCAL_VIDEO_PREFIX) || url.includes('?local=true'));

/** Format direct video URLs to load starting at 0.001 seconds (always showing first frame thumbnail) */
export const getVideoThumbnailUrl = (url) => {
  if (!url) return '';
  if (isLocalVideo(url)) return url;
  if (url.includes('#t=')) return url;
  return url + '#t=0.001';
};

/** Resolve a local-video:// URL to a playable blob URL */
export const resolveLocalVideo = async (localUrl) => {
  if (!isLocalVideo(localUrl)) return localUrl;
  // Strip any query params (e.g. ?local=true) before looking up the key
  const rawId = localUrl.slice(LOCAL_VIDEO_PREFIX.length);
  const id = rawId.split('?')[0];
  try {
    const db = await openIDB();
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(id);
      req.onsuccess = (e) => {
        resolve(e.target.result ? URL.createObjectURL(e.target.result) : null);
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
};

// ─── Main Upload Function ─────────────────────────────────────────────────────
/**
 * Uploads a video to Supabase Storage.
 * Falls back to IndexedDB local storage if Supabase is unreachable.
 */
export const uploadVideoFile = async (file) => {
  // Try Supabase first if configured
  if (isSupabaseConfigured) {
    try {
      const BUCKET = 'portfolio-videos';
      const client = supabaseAdmin || supabase;
      const fileExt = file.name.split('.').pop().toLowerCase();
      const safeName = file.name.replace(/[^a-z0-9.]/gi, '_').toLowerCase();
      const fileName = `${Date.now()}_${Math.random().toString(36).substring(2, 8)}_${safeName}`;
      const filePath = `reels/${fileName}`;

      const { error: uploadError } = await client.storage
        .from(BUCKET)
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false,
          contentType: file.type || `video/${fileExt}`,
        });

      if (!uploadError) {
        const { data: publicUrlData } = client.storage.from(BUCKET).getPublicUrl(filePath);
        if (publicUrlData?.publicUrl) return publicUrlData.publicUrl;
      } else {
        // If it's not a network error, throw so we know the exact Supabase reason
        if (!uploadError.message?.includes('fetch')) {
          throw new Error(`Supabase upload error: ${uploadError.message}`);
        }
        // Network error — fall through to local fallback
      }
    } catch (err) {
      if (err.message?.startsWith('Supabase upload error')) throw err;
      // Network error — fall through to local fallback
    }
  }

  // ── Local IndexedDB fallback ──
  const localUrl = await saveToIDB(file);
  return localUrl; // no ?local=true suffix — id must match exactly
};
