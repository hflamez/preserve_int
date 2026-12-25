import { redirect } from 'next/navigation';
import { hasAdminPassword, isAdmin, SignInCard } from '@/features/admin';
import { routes } from '@/shared/config/routes';

const AdminSignInPage = async () => {
  if (await isAdmin()) redirect(routes.admin);
  return <SignInCard isLocked={!hasAdminPassword()} />;
};

export default AdminSignInPage;
