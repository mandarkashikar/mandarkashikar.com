import { Html, Head, Main, NextScript } from 'next/document';

// Apply the saved theme before first paint on every page, so directly loading
// or refreshing /blog/* and /work/* respects the chosen theme with no flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){}})();`;

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="google-site-verification" content="gu6-dZA4wSVx4JvVjiC0A_QMLT2MI2MAYIPG94qWH7U" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
