import React, { useEffect, useState } from "react";
import { getData } from "../context/DataContext";
import FilterSection from "../components/FilterSection";
import Loading from "../assets/Loading4.webm";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import Lottie from "lottie-react";
import notfound from "../assets/Empty box by partho.gif";

function Products() {
  const { data, fetchAllProducts } = getData();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchAllProducts();
  }, [fetchAllProducts]);

  const handelCategoryChange = (e) => {
    setCategory(e.target.value);
    setPage(1);
  };

  const handelBrandChange = (e) => {
    setBrand(e.target.value);
    setPage(1);
  };

  const pageHandler = (selectPage) => {
    setPage(selectPage);
  };

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setBrand("All");
    setPriceRange([0, 5000]);
    setPage(1);
  };

  const filteredData = data?.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || item.category === category) &&
      (brand === "All" || item.brand === brand) &&
      item.price >= priceRange[0] &&
      item.price <= priceRange[1]
  );

  const dynamicPage = Math.ceil(filteredData?.length / 8);

  return (
    <div className="max-w-7xl mx-auto px-4 mb-10">

      {data?.length > 0 ? (

        <div className="flex flex-col lg:flex-row gap-8">

          {/* filter */}
          <FilterSection
            search={search}
            setSearch={setSearch}
            brand={brand}
            setBrand={setBrand}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            category={category}
            handelCategoryChange={handelCategoryChange}
            handelBrandChange={handelBrandChange}
            resetFilters={resetFilters}
          />

          {/* products */}
          {filteredData?.length > 0 ? (

            <div className="flex flex-col items-center w-full">

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7 mt-10 w-full">

                {filteredData
                  ?.slice(page * 8 - 8, page * 8)
                  .map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}

              </div>

              {dynamicPage > 1 && (
                <Pagination
                  pageHandler={pageHandler}
                  page={page}
                  dynamicPage={dynamicPage}
                />
              )}

            </div>

          ) : (

            <div className="flex justify-center items-center w-full mt-10">
               <img
                          src={notfound}
                          alt="Empty Cart"
                          className="w-64 h-64 object-contain"
                        />
            </div>

          )}

        </div>

      ) : (

        <div className="flex items-center justify-center h-96">
          <video muted autoPlay loop className="w-40">
            <source src={Loading} type="video/webm" />
          </video>
        </div>

      )}

    </div>
  );
}

export default Products;