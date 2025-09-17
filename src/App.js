import React, { useState } from "react";
import { searchWebsite } from "./api";
import beautify from 'js-beautify';
import './App.css';

function scoreToPercent(score) {
  return Math.round(Math.max(0, Math.min(1, score)) * 100);
}

function prettyHtml(html) {
  return beautify.html(html, { indent_size: 2 });
}

function truncateText(text, maxLength = 200) {
  if (!text) return "";
  return text.length > maxLength ? text.slice(0, maxLength) : text;
}

function ResultCard({ result }) {
  const [showHtml, setShowHtml] = useState(false);
  const [showFullText, setShowFullText] = useState(false);

  const isTruncated = result.text && result.text.length > 200;
  const displayText = showFullText ? result.text : truncateText(result.text);

  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: 8,
      marginBottom: 16,
      padding: 16,
      background: "#fff"
    }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 8
      }}>
        <div style={{ flex: 1, marginRight: 12, minWidth: 0 }}>
          <div style={{ whiteSpace: "pre-line", wordBreak: "break-word" }}>
            {displayText}
            {isTruncated && !showFullText && (
              <>
                ...{" "}
                <button
                  style={{
                    background: "none",
                    border: "none",
                    color: "#2980b9",
                    cursor: "pointer",
                    padding: 0,
                    fontSize: "inherit"
                  }}
                  onClick={() => setShowFullText(true)}
                >
                  View more
                </button>
              </>
            )}
            {showFullText && isTruncated && (
              <>
                {" "}
                <button
                  style={{
                    background: "none",
                    border: "none",
                    color: "#2980b9",
                    cursor: "pointer",
                    padding: 0,
                    fontSize: "inherit"
                  }}
                  onClick={() => setShowFullText(false)}
                >
                  Show less
                </button>
              </>
            )}
          </div>
        </div>
        <div style={{
          background: "#27ae60",
          color: "#fff",
          borderRadius: 16,
          padding: "4px 12px",
          fontWeight: "bold",
          fontSize: 14,
          marginLeft: 8,
          whiteSpace: "nowrap"
        }}>
          {scoreToPercent(result.score)}%
        </div>
      </div>
      <button
        style={{
          background: "none",
          border: "none",
          color: "#2980b9",
          cursor: "pointer",
          marginBottom: 8,
          display: "flex",
          alignItems: "center"
        }}
        onClick={() => setShowHtml((v) => !v)}
      >
        {showHtml ? "▼ Hide HTML" : "► Show HTML"}
      </button>
      {showHtml && (
        <pre style={{
          background: "#f4f4f4",
          padding: 12,
          borderRadius: 6,
          overflowX: "auto",
          whiteSpace: "pre-wrap",
          fontFamily: "monospace",
          fontSize: 13
        }}>
          {prettyHtml(result.html)}
        </pre>
      )}
    </div>
  );
}

export default function App() {
  const [url, setUrl] = useState("");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResults([]);
    try {
      const { data } = await searchWebsite(url, query);
      if (data.status === 1) {
        setResults(data.details.results);
      } else {
        setError(data.details || "Unknown error");
      }
    } catch (err) {
      setError("Network error");
    }
    setLoading(false);
  };

  return (
    <div style={{
      maxWidth: 700,
      margin: "40px auto",
      fontFamily: "system-ui, sans-serif",
      padding: 24
    }}>
      <h1 style={{ textAlign: "center", marginBottom: 32 }}>Site Content Search</h1>
      <form
        onSubmit={handleSearch}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          marginBottom: 32
        }}
      >
        <input
          type="text"
          placeholder="Website URL"
          value={url}
          onChange={e => setUrl(e.target.value)}
          required
          style={{ padding: 12, fontSize: 16, borderRadius: 6, border: "1px solid #ccc" }}
        />
        <div style={{ display: "flex", alignItems: "center" }}>
          <input
            type="text"
            placeholder="Search Query"
            value={query}
            onChange={e => setQuery(e.target.value)}
            required
            style={{
              flex: 1,
              padding: 12,
              fontSize: 16,
              borderRadius: "6px 0 0 6px",
              border: "1px solid #ccc",
              borderRight: "none"
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "12px 24px",
              fontSize: 16,
              borderRadius: "0 6px 6px 0",
              border: "1px solid #27ae60",
              background: "#27ae60",
              color: "#fff",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>
      </form>
      {error && <div style={{ color: "red", marginBottom: 16 }}>{error}</div>}
      {results.length > 0 && (
        <>
          <h2 style={{ marginBottom: 16 }}>Search Results</h2>
          {results.map((result, idx) => (
            <ResultCard key={idx} result={result} />
          ))}
        </>
      )}
    </div>
  );
}
