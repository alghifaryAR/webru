import "./globals.css";
import LayoutWrapper from "./components/LayoutWrapper";

export const metadata = {
  title: "UndanganKu - Undangan Digital Pernikahan Premium",
  description: "Buat undangan pernikahan digital yang cantik dan modern. 100+ template premium, mudah dikustomisasi, dan ramah lingkungan. Mulai dari Rp99.000!",
  keywords: "undangan digital, undangan pernikahan, wedding invitation, undangan online, undangan nikah",
  openGraph: {
    title: "UndanganKu - Undangan Digital Pernikahan Premium",
    description: "Buat undangan pernikahan digital yang cantik dan modern. 100+ template premium!",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
