export const metadata = {
  title: "Dra. Ytandehui - Oncología y Cirugía",
  description: "Sitio web oficial de la Dra. Ytandehui, especialista en oncología y cirugía. Ofrecemos tratamientos avanzados y atención personalizada para pacientes con cáncer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/images/logo1.jpeg" />
      </head>
      <body>{children}</body>
    </html>
  );
}
