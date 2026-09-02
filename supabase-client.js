import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://pfktwpsamplallgcnvrf.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBma3R3cHNhbXBsYWxsZ2NudnJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc0NjIxOTEsImV4cCI6MjEwMzAzODE5MX0.kDFgRoR5dKAPrgjhmPc4sYqiHoLHcfFq3t7F_9EGYUI';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
