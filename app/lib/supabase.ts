 import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

 const SUPABASE_URL = 'https://oybnsamkcaqcbgxfuxzb.supabase.co';
 const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im95Ym5zYW1rY2FxY2JneGZ1eHpiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQyOTkyODIsImV4cCI6MjA3OTg3NTI4Mn0.uQgLgjG3dBO4WveGw_bru_yoSOmtrv7OqCCz7MzAEuc';
  
 export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);