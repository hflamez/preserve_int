import { receiveTestimony } from '@/features/testimonies/receiveTestimony';

export const POST = async (request: Request): Promise<Response> => Response.json(await receiveTestimony(request));
