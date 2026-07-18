import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://uphbgrxoajohelwomkuk.supabase.co';
const serviceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVwaGJncnhvYWpvaGVsd29ta3VrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4NDM3MjQ5MCwiZXhwIjoyMDk5OTQ4NDkwfQ.ekmA0SXuO9Z33eND-qZsGfUAoPLZEaYVPVgZtNC5D1Y';

const supabase = createClient(supabaseUrl, serviceKey);

async function check() {
  try {
    const { data, error } = await supabase.from('portfolio_messages').select('*').limit(1);
    if (error) {
      console.log('RESULT: error - ' + error.message);
    } else {
      console.log('RESULT: success');
    }
  } catch (err) {
    console.log('RESULT: crash - ' + err.message);
  }
  process.exit(0);
}

check();
