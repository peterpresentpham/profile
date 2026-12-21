import type { Viewport } from 'next';
import { pageMetadata } from 'src/configs/pageMetadata';
import { siteMetadata } from 'src/configs/siteMetadata';
import Room from 'src/views/room/Room';
import RoomSeo from 'src/views/room/RoomSeo';

const { title, description, path } = siteMetadata.legacy;

export const metadata = pageMetadata({ title, description, path, image: siteMetadata.image });

// The room is dark; the rest of the site is light.
export const viewport: Viewport = { themeColor: '#07050f', colorScheme: 'dark' };

// The previous site: the interactive room. It used to be the home page.
export default function Legacy() {
  return (
    <main>
      <RoomSeo />
      <Room />
    </main>
  );
}
