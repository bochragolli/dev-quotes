// Sets the document language, metadata and site-wide styles.
import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata = {
  title: "Dev Quotes | W&S",
  description: "Random Chuck Norris jokes for developers.",
};

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
