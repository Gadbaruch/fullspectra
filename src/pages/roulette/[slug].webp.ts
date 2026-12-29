// Small pictures for the home page roulette, so a spin through 25 tools stays light.
import type { APIRoute } from 'astro';
import { join } from 'node:path';
import sharp from 'sharp';
import { rouletteTools } from '../../lib/roulette';

export const getStaticPaths = async () => (await rouletteTools()).map((e) => ({ params: { slug: e.data.slug }, props: { src: e.data.images[0].src } }));
export const GET: APIRoute = async ({ props }) => {
  const img = await sharp(join(process.cwd(), 'public', props.src)).resize(640, 400, { fit: 'cover' }).webp({ quality: 62 }).toBuffer();
  return new Response(new Uint8Array(img), { headers: { 'content-type': 'image/webp' } });
};
