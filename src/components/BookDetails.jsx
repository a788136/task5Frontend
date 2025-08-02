import React from "react";

export default function BookDetails({ book, likes, onLike, liked }) {
  return (
    <div className="flex flex-col md:flex-row gap-6 items-start">
      {/* Левая колонка: обложка и лайк */}
      <div className="flex flex-col items-center">
        {book.cover && (
          <img
            src={book.cover}
            alt={book.title}
            className="w-[120px] h-[180px] object-contain rounded-lg shadow"
          />
        )}
        <button
          className="mt-3 flex items-center gap-2 px-3 py-2 rounded bg-blue-100 select-none"
          onClick={onLike}
          type="button"
          disabled={liked}
          style={{
            // Без изменений вообще: не opacity, не cursor, ничего!
            // Просто кнопка не реагирует на клик при disabled, но вид не меняется
          }}
        >
          <span style={{ fontSize: "1.5em", lineHeight: 1 }}>👍</span>
          <span className="font-bold text-blue-700 text-lg">{likes ?? book.likes ?? 0}</span>
        </button>
      </div>
      {/* Правая колонка: инфо */}
      <div>
        <h2 className="font-bold text-xl mb-1">{book.title}</h2>
        <div className="mb-1"><b>Автор(ы):</b> {book.authors.join(', ')}</div>
        <div className="mb-1"><b>Издатель:</b> {book.publisher}</div>
        <div className="mb-1"><b>ISBN:</b> {book.isbn}</div>
        <div>
  <b>Отзывы:</b>
  <div className="mt-5">
    {book.reviews && book.reviews.length > 0 ? (
      book.reviews.map((r, i) => (
        <div key={i} className="mb-4">
          <div>{r.text}</div>
          <div className="ml-2 text-gray-500 text-sm italic">-{r.author}</div>
        </div>
      ))
    ) : (
      <div>Нет отзывов</div>
    )}
  </div>
</div>
      </div>
    </div>
  );
}
