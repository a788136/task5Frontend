import React from "react";

export default function BookGallery({ books }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
      {books.map(book => (
        <div key={book.index} className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
          <img
            src={book.cover}
            alt={book.title}
            className="w-[120px] h-[180px] object-contain rounded-lg mb-3"
          />
          <div className="font-bold text-lg mb-1 text-center">{book.title}</div>
          <div className="mb-1 text-center text-gray-600">{book.authors.join(", ")}</div>
          <div className="mb-1 text-center text-gray-500 text-sm">{book.publisher}</div>
          <div className="flex items-center gap-1 mt-2">
            <span style={{ fontSize: "1.2em" }}>👍</span>
            <span className="font-bold text-blue-700">{book.likes}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
