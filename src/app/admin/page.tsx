import { AdminShell, getTestimonies, TestimonyDashboard } from '@/features/admin';

const AdminTestimoniesPage = async () => {
  const testimonies = await getTestimonies();

  return (
    <AdminShell
      current="testimonies"
      pendingCount={testimonies.filter(({ status }) => status === 'pending').length}
    >
      <TestimonyDashboard testimonies={testimonies} />
    </AdminShell>
  );
};

export default AdminTestimoniesPage;
