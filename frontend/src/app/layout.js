import "./globals.css";

export const metadata = {
  title: "KLH Lyrics",
  description: "Kannada lyrics in Kannada and English",
};

export default function RootLayout({ children }) {
  return (
    <html lang="kn">
      <body>
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "14px 32px",
            borderBottom: "1px solid #eee",
            background: "#fff",
          }}
        >
          <a href="/" style={{ fontSize: 20, fontWeight: 600 }}>
            KLH <span style={{ color: "#D85A30" }}>Lyrics</span>
          </a>
          <div style={{ display: "flex", gap: 24 }}>
            <a href="/movies" style={{ fontSize: 14, color: "#666" }}>
              Movies
            </a>
            <a href="/singers" style={{ fontSize: 14, color: "#666" }}>
              Singers
            </a>
            <a href="/actors" style={{ fontSize: 14, color: "#666" }}>
              Actors
            </a>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
