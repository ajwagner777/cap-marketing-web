/** The help topics' screenshots, copied from the app's API at build time (src/lib/help.ts). */
import type { APIRoute, GetStaticPaths } from 'astro';
import { helpScreens, type Screen } from '../../../lib/help';

export const getStaticPaths: GetStaticPaths = async () =>
  [...(await helpScreens()).values()].map((screen) => ({ params: { name: screen.name }, props: { screen } }));

export const GET: APIRoute = ({ props }) =>
  new Response(new Uint8Array((props as { screen: Screen }).screen.bytes), { headers: { 'content-type': 'image/webp' } });
