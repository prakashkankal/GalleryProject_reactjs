import React, { useEffect, useState } from "react";
import axios from "axios";
import Gallery from "./components/Gallery";
import Pagination from "./components/Pagination";

const App = () => {
  const [data, setData] = useState([]);
  const [index, setIndex] = useState(1);

  async function getData() {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=15`
    );
    setData(response.data);
  }

  useEffect(() => {
    getData();
  }, [index]);

  return (
    <div className="w-full h-screen bg-black overflow-hidden">

      <div className="w-full flex justify-center mt-5">
        <h1 className="text-amber-50 m-auto text-3xl font-bold">Gallery</h1>
      </div>

      <Gallery data={data} />

      <Pagination 
        index={index} 
        setIndex={setIndex} 
        setData={setData} 
      />

    </div>
  );
};

export default App;
