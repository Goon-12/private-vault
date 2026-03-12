import "./globals.css";

export const metadata = {
  title: "PrivateVault",
  description: "Secure private cloud storage",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}