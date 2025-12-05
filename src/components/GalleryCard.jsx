import React from "react";

const GalleryCard = ({ elem }) => {
  return (
    <div className="w-85 h-50 bg-white/20 backdrop-blur-md p-5 rounded-2xl">
      <a href={elem.url} target="_blank" rel="noreferrer">
        <img className="w-full h-full" src={elem.download_url} alt="" />
      </a>
    </div>
  );
};

export default GalleryCard;
