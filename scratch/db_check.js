// Quick Supabase Database Health Check
const SUPABASE_URL = 'https://uphbgrxoajoheltwomkuk.supabase.co';
const ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVwaGJncnhvYWpvaGVsd29ta3VrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQzNzI0OTAsImV4cCI6MjA5OTk0ODQ5MH0.GdENNKSLYV577Gjvq5RHfcBUVq-mFLo7t3NfhySvr4I';

const tables = [
  'portfolio_profiles',
  'portfolio_skills',
  'portfolio_experiences',
  'portfolio_projects',
  'portfolio_education',
  'portfolio_certifications',
  'portfolio_reels',
];

async function checkTable(table) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?limit=1`, {
    headers: {
      apikey: ANON_KEY,
      Authorization: `Bearer ${ANON_KEY}`,
      'Content-Type': 'application/json',
    },
  });
  const data = await res.json();
  const rowCount = Array.isArray(data) ? data.length : 0;
  const status = res.ok ? '✅ OK' : `❌ ERROR ${res.status}`;
  return { table, status, rowCount, detail: !res.ok ? JSON.stringify(data) : null };
}

async function checkStorage() {
  const res = await fetch(`${SUPABASE_URL}/storage/v1/bucket`, {
    headers: {
      apikey: ANON_KEY,
      Authorization: `Bearer ${ANON_KEY}`,
    },
  });
  const data = await res.json();
  if (res.ok && Array.isArray(data)) {
    return { status: '✅ OK', buckets: data.map(b => b.name) };
  }
  return { status: `❌ ${res.status}`, buckets: [], error: JSON.stringify(data) };
}

async function run() {
  console.log('\n╔══════════════════════════════════════════════╗');
  console.log('║     SUPABASE DATABASE HEALTH CHECK           ║');
  console.log('╚══════════════════════════════════════════════╝\n');

  // Check all tables
  console.log('📋 TABLE STATUS:');
  const results = await Promise.all(tables.map(checkTable));
  let allOk = true;
  results.forEach(({ table, status, rowCount, detail }) => {
    const emoji = status.startsWith('✅') ? '' : '';
    console.log(`  ${status}  ${table.padEnd(35)} rows: ${rowCount}`);
    if (detail) {
      console.log(`       ↳ ${detail}`);
      allOk = false;
    }
  });

  // Check storage
  console.log('\n📦 STORAGE BUCKETS:');
  const storage = await checkStorage();
  console.log(`  ${storage.status}  Buckets: ${storage.buckets.length > 0 ? storage.buckets.join(', ') : 'none found'}`);
  if (storage.error) console.log(`       ↳ ${storage.error}`);

  console.log('\n──────────────────────────────────────────────');
  if (allOk) {
    console.log('🟢 All tables are accessible. Database is ready!');
  } else {
    console.log('🔴 Some tables are missing or inaccessible.');
    console.log('   → Run the schema.sql in Supabase SQL Editor to create them.');
  }
  console.log('──────────────────────────────────────────────\n');
}

run().catch(err => console.error('Fatal error:', err));
