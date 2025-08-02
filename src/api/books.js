const API_URL = import.meta.env.VITE_API_URL || '';

export async function fetchBooks({ region, seed, page, perPage, likes, reviews }) {
  const params = new URLSearchParams({ region, seed, page, perPage, likes, reviews });
  const res = await fetch(`${API_URL}/api/books?${params.toString()}`);
  if (!res.ok) throw new Error("Ошибка загрузки книг");
  const data = await res.json();
  return data.books;
}
