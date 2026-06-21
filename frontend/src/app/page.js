"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function Home() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [tab, setTab] = useState("songs");
  const router = useRouter();

  useEffect(() => {
    fetch(`${API}/api/movies`)
      .then((r) => r.json())
      .then(setMovies);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/songs/${encodeURIComponent(search.trim())}`);
    }
  };

  const tabs = ["Songs", "Movies", "Singers", "Actors"];

  return (
    <main>
      {/* Hero */}
      <div
        style={{
          padding: "48px 32px 32px",
          textAlign: "center",
          background: "#fff",
          borderBottom: "1px solid #eee",
        }}
      >
        <h1 style={{ fontSize: 32, fontWeight: 600, marginBottom: 8 }}>
          ಕನ್ನಡ Lyrics
        </h1>
        <p style={{ color: "#666", marginBottom: 24 }}>
          Search songs, movies, singers and actors
        </p>
        <form
          onSubmit={handleSearch}
          style={{
            display: "flex",
            maxWidth: 520,
            margin: "0 auto",
            border: "1px solid #ddd",
            borderRadius: 12,
            overflow: "hidden",
            background: "#fff",
          }}
        >
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search songs, movies, singers..."
            style={{
              flex: 1,
              padding: "12px 16px",
              border: "none",
              outline: "none",
              fontSize: 15,
            }}
          />
          <button
            type="submit"
            style={{
              padding: "12px 20px",
              background: "#D85A30",
              color: "#fff",
              border: "none",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            Search
          </button>
        </form>
      </div>

      {/* Tabs */}
      <div
        style={{
          display: "flex",
          borderBottom: "1px solid #eee",
          background: "#fff",
          padding: "0 32px",
        }}
      >
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t.toLowerCase())}
            style={{
              padding: "12px 20px",
              border: "none",
              background: "none",
              cursor: "pointer",
              fontSize: 14,
              color: tab === t.toLowerCase() ? "#D85A30" : "#666",
              borderBottom:
                tab === t.toLowerCase()
                  ? "2px solid #D85A30"
                  : "2px solid transparent",
              fontWeight: tab === t.toLowerCase() ? 600 : 400,
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: "28px 32px", maxWidth: 900, margin: "0 auto" }}>
        {tab === "movies" && (
          <>
            <p
              style={{
                fontSize: 11,
                color: "#999",
                textTransform: "uppercase",
                letterSpacing: 1,
                marginBottom: 16,
              }}
            >
              All movies
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: 12,
              }}
            >
              {movies.map((m) => (
                <a
                  key={m.id}
                  href={`/movies/${m.id}`}
                  style={{
                    background: "#fff",
                    border: "1px solid #eee",
                    borderRadius: 12,
                    padding: "14px 16px",
                    display: "block",
                  }}
                >
                  <div style={{ fontWeight: 500, marginBottom: 4 }}>
                    {m.name}
                  </div>
                  <div style={{ fontSize: 12, color: "#888" }}>{m.name_kn}</div>
                  <div style={{ fontSize: 12, color: "#888" }}>
                    {m.year} · {m.language}
                  </div>
                  <span
                    style={{
                      display: "inline-block",
                      marginTop: 8,
                      fontSize: 11,
                      padding: "2px 8px",
                      borderRadius: 20,
                      background: "#FAECE7",
                      color: "#993C1D",
                    }}
                  >
                    {m.language}
                  </span>
                </a>
              ))}
            </div>
          </>
        )}
        {tab === "songs" && (
          <p style={{ color: "#888", fontSize: 14 }}>
            Search for a song above to see lyrics in Kannada and English.
          </p>
        )}
        {tab === "singers" && (
          <p style={{ color: "#888", fontSize: 14 }}>
            Search for a singer name above to see their songs.
          </p>
        )}
        {tab === "actors" && (
          <p style={{ color: "#888", fontSize: 14 }}>
            Search for an actor name above to see their movies and songs.
          </p>
        )}
      </div>
    </main>
  );
}
