import { AdminShell, GalleryManager, getTestimonies } from '@/features/admin';
import { getGalleryItems } from '@/features/gallery';

const AdminGalleryPage = async () => {
  const testimonies = await getTestimonies();

  return (
    <AdminShell current="gallery" pendingCount={testimonies.filter(({ status }) => status === 'pending').length}>
      <GalleryManager items={await getGalleryItems()} />
    </AdminShell>
  );
};

export default AdminGalleryPage;
