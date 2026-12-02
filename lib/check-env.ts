// Check environment variables
export function checkSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  console.log('🔍 Checking Supabase Environment Variables:');
  console.log('URL exists:', !!url);
  console.log('URL value:', url);
  console.log('Key exists:', !!key);
  console.log('Key length:', key?.length);
  console.log('Key preview:', key?.substring(0, 20) + '...');
  
  if (!url || !key) {
    console.error('❌ Missing Supabase environment variables!');
    return false;
  }
  
  console.log('✅ Supabase environment variables loaded');
  return true;
}
