export default (phase) => {
  const isDevServer = phase === 'phase-development-server';

  return {
    // Automatically Copying Traced Files
    output: 'standalone',
    reactStrictMode: true,
    images: {
      deviceSizes: [520, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
      // No `remotePatterns`: every image is in `public/`, and an open list lets anyone use our optimizer.
    },
    async headers() {
      if (isDevServer) {
        return [];
      }

      return [
        {
          source:
            '/:all*.(jpg|jpeg|gif|png|ico|cur|gz|svg|svgz|mp4|ogg|ogv|webm|htc|glb|gltf|woff)',
          headers: [
            {
              key: 'Cache-Control',
              value: 'public, max-age=31536000, immutable',
            },
          ],
        },
        {
          // Not fingerprinted, so a shorter cache than the rule above: a replaced file shows up within a day.
          source: '/:all*.(webp|mp3|opus)',
          headers: [
            {
              key: 'Cache-Control',
              value: 'public, max-age=86400, stale-while-revalidate=604800',
            },
          ],
        },
      ];
    },
  };
};
