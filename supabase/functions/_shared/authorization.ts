import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

export function isServiceRoleRequest(req: Request, serviceRoleKey: string): boolean {
  return Boolean(serviceRoleKey) && req.headers.get('authorization') === `Bearer ${serviceRoleKey}`;
}

export async function getRequestUser(req: Request, supabaseUrl: string, anonKey: string) {
  const authorization = req.headers.get('authorization');
  if (!authorization) return null;

  const authClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authorization } },
  });
  const { data: { user }, error } = await authClient.auth.getUser();
  if (error || !user) return null;
  return user;
}

export async function authorizeAdminOrService(
  req: Request,
  adminClient: ReturnType<typeof createClient>,
  supabaseUrl: string,
  anonKey: string,
  serviceRoleKey: string,
) {
  if (isServiceRoleRequest(req, serviceRoleKey)) {
    return { allowed: true as const, mode: 'service' as const };
  }

  const user = await getRequestUser(req, supabaseUrl, anonKey);
  if (!user) return { allowed: false as const, status: 401 as const };

  const { data: role, error } = await adminClient
    .from('user_roles')
    .select('user_id')
    .eq('user_id', user.id)
    .eq('role', 'admin')
    .maybeSingle();
  if (error || !role) return { allowed: false as const, status: 403 as const };

  return { allowed: true as const, mode: 'admin' as const, user };
}