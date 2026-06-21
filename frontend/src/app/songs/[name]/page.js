"use client";
import { useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function SongPage({ params }) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const name = decodeURIComponent(params.name);

  useEffect(() => {
    fetch(`${API}/api/songs/search?name=${encodeURIComponent(name)}`)
      .then((r) => r.json())
      .then((data) => {
        setResults(data);
        setLoading(false);
      });
  }, [name]);

  if (loading)
    return <div style={{ padding: 32, color: "#888" }}>Loading...</div>;
  if (!results.length)
    return <div style={{ padding: 32 }}>No song found for "{name}"</div>;

  const song = results[0];

  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "32px 24px" }}>
      {/* Song header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 600 }}>{song.song_title}</h1>
        <p style={{ fontSize: 18, color: "#888", marginTop: 4 }}>
          {song.song_title_kannada}
        </p>
        <div
          style={{
            marginTop: 16,
            padding: "16px",
            background: "#fff",
            border: "1px solid #eee",
            borderRadius: 12,
          }}
        >
          <table
            style={{ width: "100%", fontSize: 14, borderCollapse: "collapse" }}
          >
            <tbody>
              <tr>
                <td style={{ color: "#888", padding: "6px 0", width: 120 }}>
                  Movie
                </td>
                <td style={{ fontWeight: 500 }}>
                  {song.movie}{" "}
                  {song.movie_kannada ? `· ${song.movie_kannada}` : ""}
                </td>
              </tr>
              <tr>
                <td style={{ color: "#888", padding: "6px 0" }}>Year</td>
                <td>{song.movie_year}</td>
              </tr>
              <tr>
                <td style={{ color: "#888", padding: "6px 0" }}>Director</td>
                <td>{song.director}</td>
              </tr>
              <tr>
                <td style={{ color: "#888", padding: "6px 0" }}>Crew</td>
                <td>{song.song_crew}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Lyrics */}
      <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
        Lyrics
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {results.map((r, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              border: "1px solid #eee",
              borderRadius: 12,
              padding: "20px",
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: "#999",
                textTransform: "uppercase",
                letterSpacing: 1,
                marginBottom: 12,
              }}
            >
              {r.lyrics_language === "kn" ? "ಕನ್ನಡ" : "English"}
            </div>
            <p style={{ fontSize: 15, lineHeight: 2, whiteSpace: "pre-wrap" }}>
              {r.lyrics}
            </p>
          </div>
        ))}
      </div>

      <a
        href="/"
        style={{
          display: "inline-block",
          marginTop: 32,
          fontSize: 14,
          color: "#D85A30",
        }}
      >
        ← Back to home
      </a>
    </main>
  );
}
