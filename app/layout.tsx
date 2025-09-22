import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Idyllic Aviation Detailing | Excellence Above the Clouds",
  description: "Servicios premium de detailing para aeronaves. Experiencia de lujo, resultados impecables, tecnología de punta.",
  keywords: "aviation detailing, aircraft cleaning, luxury aviation services, jet detailing, airplane cleaning",
  openGraph: {
    title: "Idyllic Aviation Detailing",
    description: "Excellence Above the Clouds - Servicios premium de detailing para aeronaves",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}