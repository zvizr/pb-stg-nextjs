import type { ReactNode } from "react";
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><title>pb-next-standard</title></head>
      <body>{children}</body>
    </html>
  );
}
