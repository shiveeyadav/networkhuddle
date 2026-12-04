import { Plus_Jakarta_Sans } from 'next/font/google';
import '../styles/globals.css';
import Layout from '../components/Layout';
import SiteContext from '../components/SiteContext';

const display = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], display: 'swap' });

export default function App({ Component, pageProps }) {
  const site = {
    viewer: pageProps.viewer || null,
    siteUrl: pageProps.siteUrl || '',
  };
  return (
    <SiteContext.Provider value={site}>
      <style jsx global>{`
        :root {
          --font-display: ${display.style.fontFamily};
        }
      `}</style>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </SiteContext.Provider>
  );
}
