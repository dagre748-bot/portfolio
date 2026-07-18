const SUPABASE_URL = 'https://uphbgrxoajoheltwomkuk.supabase.co';
const ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVwaGJncnhvYWpvaGVsd29ta3VrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQzNzI0OTAsImV4cCI6MjA5OTk0ODQ5MH0.GdENNKSLYV577Gjvq5RHfcBUVq-mFLo7t3NfhySvr4I';

async function getProfiles() {
  console.log('Fetching profiles from Supabase...');
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/portfolio_profiles?select=*`, {
      headers: {
        apikey: ANON_KEY,
        Authorization: `Bearer ${ANON_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) {
      console.log('API Error:', res.status, res.statusText);
      const err = await res.json();
      console.log('Error details:', err);
      return;
    }

    const data = await res.json();
    console.log('Profiles currently in Database:');
    console.log(JSON.stringify(data, null, 2));
  } catch (e) {
    console.error('Fetch request failed:', e);
  }
}

getProfiles();
