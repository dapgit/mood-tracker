import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wazmctccengqoohecfyl.supabase.co';
const supabaseKey = 'sb_publishable_iKm0DAW9tvB60csCnAiXvA_NoS1s4oD';

export const supabase = createClient(supabaseUrl, supabaseKey);
