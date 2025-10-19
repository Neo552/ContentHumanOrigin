import './globals.css';

// Root layout - returns children only (needed for next-intl)
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
