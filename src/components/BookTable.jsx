import React, { useState } from "react";
import BookDetails from "./BookDetails";

export default function BookTable({ books }) {
  const [openedIndex, setOpenedIndex] = useState(null);
  // Лайки и факт лайка по книге
  const [likesState, setLikesState] = useState({});
  const [likedBooks, setLikedBooks] = useState({});

  function handleLike(book) {
    if (likedBooks[book.index]) return; // Уже лайкнута — ничего не делаем
    setLikesState(prev => ({
      ...prev,
      [book.index]: (prev[book.index] || book.likes || 0) + 1
    }));
    setLikedBooks(prev => ({
      ...prev,
      [book.index]: true
    }));
  }

  return (
    <div className="overflow-x-auto rounded-lg shadow bg-white">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2"></th>
            <th className="p-2">#</th>
            <th className="p-2">ISBN</th>
            <th className="p-2">Название</th>
            <th className="p-2">Авторы</th>
            <th className="p-2">Издатель</th>
            <th className="p-2 text-center">Лайки</th>
          </tr>
        </thead>
        <tbody>
          {books.map(book => {
            const isOpen = openedIndex === book.index;
            const likes = likesState[book.index] ?? book.likes ?? 0;
            const liked = likedBooks[book.index] ?? false;
            return (
              <React.Fragment key={book.index}>
                <tr
                  className="hover:bg-blue-50 cursor-pointer transition"
                  onClick={() => setOpenedIndex(isOpen ? null : book.index)}
                >
                  <td className="p-2 text-center w-8 align-middle">
                    <span
                      className={
                        "inline-block transition-transform duration-200 " +
                        (isOpen ? "rotate-180" : "")
                      }
                    >
                      ▼
                    </span>
                  </td>
                  <td className="p-2">{book.index}</td>
                  <td className="p-2">{book.isbn}</td>
                  <td className="p-2">{book.title}</td>
                  <td className="p-2">{book.authors.join(", ")}</td>
                  <td className="p-2">{book.publisher}</td>
                  <td className="p-2 text-center">
                    <button
                      className="text-pink-500 hover:text-pink-700 font-bold flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                      type="button"
                      onClick={e => {
                        e.stopPropagation();
                        handleLike(book);
                      }}
                      disabled={liked}
                      title={liked ? "Вы уже лайкнули эту книгу" : "Лайкнуть"}
                      style={liked ? { opacity: 0.5, cursor: "not-allowed" } : {}}
                    >
                      <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"/>
                      </svg>
                      {likes}
                    </button>
                  </td>
                </tr>
                {isOpen && (
                  <tr>
                    <td colSpan={7} className="p-3 bg-blue-50">
                      <BookDetails
                        book={book}
                        likes={likes}
                        onLike={() => handleLike(book)}
                        liked={liked}
                      />
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
