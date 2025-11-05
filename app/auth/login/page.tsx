import LoginForm from '@/features/common/ui/LoginForm';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function LoginPage() {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (userData?.user) {
    redirect('/dashboard');
  }
  return <LoginForm />;
}