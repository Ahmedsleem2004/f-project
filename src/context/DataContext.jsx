import { createContext, useContext, useState, useCallback, useMemo } from "react";
import axios from "axios";

export const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [data, setData] = useState([]);

  const fetchAllProducts = useCallback(async () => {
    try {
      const res = await axios.get("https://dummyjson.com/products?limit=150");
      const products = res.data.products || [];

      const bannedCategories = [
        "beauty",
        "fragrances",
        "groceries",
        "kitchen-accessories",
        "skin-care",
        "mens-shirts",
        "mens-shoes",
        "furniture",
        "home-decoration"
      ];

      const filteredProducts = products.filter(
        (item) => !bannedCategories.includes(item.category)
      );

      setData(filteredProducts);
    } catch (error) {
      console.log(error);
    }
  }, []);

  const getUniqueCategory = (data, property) => {
    return ["All", ...new Set(data.map((item) => item[property]))];
  };

  const categoryOnlyData = useMemo(
    () => getUniqueCategory(data, "category"),
    [data]
  );

  const brandOnlyData = useMemo(
    () => getUniqueCategory(data, "brand"),
    [data]
  );

  const value = {
    data,
    fetchAllProducts,
    categoryOnlyData,
    brandOnlyData,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};

export const getData = () => useContext(DataContext);
