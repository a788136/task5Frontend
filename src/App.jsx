import React, { useState, useEffect } from "react";
import ControlsPanel from "./components/ControlsPanel";
import BookTable from "./components/BookTable";
import BookGallery from "./components/BookGallery"; // <--- обязательно добавь этот компонент!
import { fetchBooks } from "./api/books";
import InfiniteScroll from "react-infinite-scroll-component";

export default function App() {
  const [region, setRegion] = useState("en-US");
  const [seed, setSeed] = useState("42");
  const [likes, setLikes] = useState(3.7);
  const [reviews, setReviews] = useState(2.2);

  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(20);
  const [books, setBooks] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const [viewMode, setViewMode] = useState("table"); // <--- ЭТО ДОБАВЬ!

  useEffect(() => {
    setBooks([]);
    setPage(1);
    setHasMore(true);
    loadBooks(1, true);
    // eslint-disable-next-line
  }, [region, seed, likes, reviews]);

  async function loadBooks(pageToLoad = page, reset = false) {
    setLoading(true);
    try {
      const newBooks = await fetchBooks({
        region, seed, page: pageToLoad, perPage, likes, reviews
      });
      if (reset) {
        setBooks(newBooks);
      } else {
        setBooks(prev => [...prev, ...newBooks]);
      }
      if (newBooks.length < perPage) {
        setHasMore(false);
      }
    } catch (e) {
      setHasMore(false);
    }
    setLoading(false);
  }

  function fetchNext() {
    const nextPage = page + 1;
    setPage(nextPage);
    loadBooks(nextPage);
  }

  function handleRandomSeed() {
    setSeed(String(Math.floor(Math.random() * 1e7)));
  }

  return (
    <div className="mx-[50px]">
      <h1 className="text-3xl font-bold mb-6">Book Store</h1>
      <ControlsPanel
        region={region}
        setRegion={setRegion}
        seed={seed}
        setSeed={setSeed}
        likes={likes}
        setLikes={setLikes}
        reviews={reviews}
        setReviews={setReviews}
        onRandomSeed={handleRandomSeed}
        books={books} 
        viewMode={viewMode}
        setViewMode={setViewMode}
      />
      {viewMode === "table" ? (
        <InfiniteScroll
          dataLength={books.length}
          next={fetchNext}
          hasMore={hasMore}
          loader={<div className="text-center p-4">Загрузка...</div>}
          endMessage={
            <div className="text-center p-4 text-gray-500">Больше книг нет</div>
          }
        >
          <BookTable books={books} />
        </InfiniteScroll>
      ) : (
        <BookGallery books={books} />
      )}
    </div>
  );
}
