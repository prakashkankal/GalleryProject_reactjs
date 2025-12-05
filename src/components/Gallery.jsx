import React from "react";
import GalleryCard from "./GalleryCard";

const Gallery = ({ data }) => {
  return (
    <div className="w-[95%] h-[80%] flex flex-wrap gap-5 m-10 p-4 bg-white/20 backdrop-blur-md rounded-3xl justify-center items-center">

      {data.length === 0 ? (
        <h1 className="text-3xl text-amber-50">Loading...</h1>
      ) : (
        data.map((elem, idx) => <GalleryCard key={idx} elem={elem} />)
      )}

    </div>
  );
};

export default Gallery;
