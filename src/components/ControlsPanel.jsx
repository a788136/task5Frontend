import React from "react";
import Papa from "papaparse";

export default function ControlsPanel({
  region, setRegion,
  seed, setSeed,
  likes, setLikes,
  reviews, setReviews,
  onRandomSeed,
  books = [],
  viewMode, setViewMode, 
}) {
  const regions = [
    { code: "en-US", name: "English (USA)" },
    { code: "fr-FR", name: "Français (France)" },
    { code: "de-DE", name: "Deutsch (Deutschland)" },
    { code: "ru-RU", name: "Русский (Россия)" },
    { code: "ja-JP", name: "日本語 (日本)" },
  ];

  // Экспорт в CSV
  function handleExportCSV() {
    if (!books || !books.length) return;
    const rows = books.map(book => ({
      index: book.index,
      isbn: book.isbn,
      title: book.title,
      authors: book.authors.join("; "),
      publisher: book.publisher,
      likes: book.likes,
      reviews: book.reviews?.map(r => `${r.text} [${r.author}]`).join(" || "),
    }));
    const csv = Papa.unparse(rows, { quotes: true });
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "books.csv";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(url);
      a.remove();
    }, 500);
  }

  return (
    <div className="justify-between flex flex-wrap gap-4 items-end p-4 bg-white rounded-lg">
      <div>
        <label className="block text-sm mb-1">Язык/Регион:</label>
        <select
          className="p-2 border rounded"
          value={region}
          onChange={e => setRegion(e.target.value)}
        >
          {regions.map(r => (
            <option key={r.code} value={r.code}>{r.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm mb-1">Seed:</label>
        <input
          className="p-2 border rounded w-24"
          value={seed}
          onChange={e => setSeed(e.target.value)}
        />
        <button
          type="button"
          className="ml-2 px-3 py-2 border rounded bg-gray-100 hover:bg-gray-200"
          onClick={onRandomSeed}
        >🎲</button>
      </div>

      <div>
        <label className="block text-sm mb-1">Лайки (0–10):</label>
        <input
          className="w-32"
          type="range"
          min="0" max="10" step="0.1"
          value={likes}
          onChange={e => setLikes(Number(e.target.value))}
        />
        <span className="ml-2">{likes}</span>
      </div>

      <div>
        <label className="block text-sm mb-1">Отзывы (0–10):</label>
        <input
          className="w-32"
          type="number"
          min="0" max="10" step="0.1"
          value={reviews}
          onChange={e => setReviews(Number(e.target.value))}
        />
      </div>

      <button
        className="px-4 py-2 bg-green-600 text-white rounded shadow hover:bg-green-700"
        onClick={handleExportCSV}
        type="button"
      >
        Экспорт в CSV
      </button>
      <div className="flex gap-2 items-center">
        <button
          type="button"
          className={`px-3 py-2 rounded ${viewMode === "table" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
          onClick={() => setViewMode("table")}
        >Таблица</button>
        <button
          type="button"
          className={`px-3 py-2 rounded ${viewMode === "gallery" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
          onClick={() => setViewMode("gallery")}
        >Галерея</button>
      </div>
    </div>
  );
}
