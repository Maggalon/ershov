import "./globals.css";

export const metadata = {
  title: "Стас Ершов — Медиа Креатор",
  description:
    "Визуал, который продаёт без слов. Создаю контент, который бренды ставят на главную.",
  openGraph: {
    title: "Стас Ершов — Медиа Креатор",
    description:
      "Визуал, который продаёт без слов. Создаю контент, который бренды ставят на главную.",
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;700&family=Inter:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
