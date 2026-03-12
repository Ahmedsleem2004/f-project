import React, { useMemo } from "react";
import { getData } from "../context/DataContext";
import { useNavigate } from "react-router-dom";

function Category() {
  const navigate = useNavigate();
  const { data } = getData();

  const getUniqueCategory = (data, property) => {
    return [...new Set(data.map((item) => item[property]))];
  };

  const categoryOnlyData = useMemo(
    () => getUniqueCategory(data, "category"),
    [data]
  );

  return (
    <div className="bg-[#101829]">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-3 md:gap-4 py-6 px-4">
        {categoryOnlyData?.map((item, index) => (
          <button
            key={index}
            className="uppercase bg-gradient-to-r from-red-500 to-purple-500 
            text-white px-4 py-2 rounded-md cursor-pointer 
            text-sm md:text-base hover:scale-105 transition"
            onClick={() => navigate(`/category/${item}`)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Category;