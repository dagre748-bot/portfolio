import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://uphbgrxoajohelwomkuk.supabase.co';
const serviceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVwaGJncnhvYWpvaGVsd29ta3VrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4NDM3MjQ5MCwiZXhwIjoyMDk5OTQ4NDkwfQ.ekmA0SXuO9Z33eND-qZsGfUAoPLZEaYVPVgZtNC5D1Y';

const supabase = createClient(supabaseUrl, serviceKey);

async function sync() {
  console.log('Clearing old education records...');
  const { error: delError } = await supabase.from('portfolio_education').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  if (delError) {
    console.error('Delete error:', delError.message);
  }

  console.log('Inserting new education records...');
  const { data, error: insError } = await supabase.from('portfolio_education').insert([
    { degree: 'Bachelor of Computer Applications (BCA)', institution: 'JSPM University', period: '2023-2026', score: 'Pursuing', icon: 'GraduationCap', position: 0 },
    { degree: 'Higher Secondary (12th)', institution: 'High School', period: '2021-2023', score: '64%', icon: 'BookOpen', position: 1 },
    { degree: 'Secondary School (10th)', institution: 'School', period: '2019-2021', score: '95%', icon: 'Award', position: 2 }
  ]);

  if (insError) {
    console.error('Insert error:', insError.message);
  } else {
    console.log('Successfully synced education database!');
  }
  process.exit(0);
}

sync();
