import React from "react";

const Pagination = ({ index, setIndex, setData }) => {
  function nextPage() {
    setIndex(index + 1);
    setData([]);
  }

  function prevPage() {
    if (index > 1) {
      setIndex(index - 1);
      setData([]);
    }
  }

  return (
    <div className="w-full flex justify-center items-center gap-30 fixed left-1 bottom-5">
      <button
        className="bg-white border px-4 py-2 rounded active:scale-95"
        onClick={prevPage}
      >
        Prev
      </button>

      <h1 className="text-white font-bold text-2xl">Page {index}</h1>

      <button
        className="bg-white border px-4 py-2 rounded active:scale-95"
        onClick={nextPage}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
