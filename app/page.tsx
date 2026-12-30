import Home from 'src/views/portfolio/Home';
import { JsonLd } from 'src/views/portfolio/JsonLd';
import { homeJsonLd, homeMetadata } from 'src/views/portfolio/seo';

export const metadata = homeMetadata('en');

export default function Page() {
  return (
    <>
      <JsonLd data={homeJsonLd('en')} />
      <Home lang="en" />
    </>
  );
}
