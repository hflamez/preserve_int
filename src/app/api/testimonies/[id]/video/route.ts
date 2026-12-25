import { createUploadResponse } from '@/core/storage/uploads';
import { isPublished } from '@/core/testimonies/testimony';
import { testimonyStore } from '@/core/testimonies/testimonyStore';
import { isAdmin } from '@/features/admin/session';

/** Unpublished videos answer 404 to everyone but admins, so their existence isn't revealed. */
export const GET = async (
  request: Request,
  { params }: RouteContext<'/api/testimonies/[id]/video'>,
): Promise<Response> => {
  const { id } = await params;
  const testimony = await testimonyStore.find(id);
  const canWatch = testimony !== null && (isPublished(testimony) || (await isAdmin()));
  if (!canWatch || testimony.video?.kind !== 'file') return new Response(null, { status: 404 });

  const { fileName, contentType } = testimony.video;
  return createUploadResponse(fileName, contentType, request.headers.get('range'));
};
