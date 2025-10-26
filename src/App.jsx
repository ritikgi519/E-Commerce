import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import Category from "./Category";

function App() {
  const [finalCategory, setFinalCategory] = useState([]);
  const [finalPro, setFinalProduct] = useState([]);
  const [catName, setcatName] = useState("");

  // Fetch categories
  const getCategory = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/products/categories");
      setFinalCategory(res.data);
    } catch (err) {
      console.error("Error loading categories:", err);
    }
  };

  // Fetch all products
  const getProducts = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/products");
      setFinalProduct(res.data.products);
    } catch (err) {
      console.error("Error loading products:", err);
    }
  };

  useEffect(() => {
    getCategory();
    getProducts();
  }, []);

  // Fetch category-wise products
  useEffect(() => {
    if (catName !== "") {
      axios
        .get(`https://dummyjson.com/products/category/${catName}`)
        .then((res) => setFinalProduct(res.data.products))
        .catch((err) => console.error("Error loading category products:", err));
    }
  }, [catName]);

 return (
  <div className="py-10 px-4 bg-gray-50 min-h-screen">
    <div className="max-w-[1320px] mx-auto">
      <h1 className="text-center text-[40px] font-bold mb-10 text-gray-800">
        Our Products
      </h1>

      <div className="grid grid-cols-[250px_1fr] gap-8 items-start">
        {/* Left Side: Categories */}
        <aside className="bg-white p-4 rounded-xl shadow-md sticky top-10 h-fit">
          <Category finalCategory={finalCategory} setcatName={setcatName} />
        </aside>

        {/* Right Side: Products */}
        <main>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {finalPro && finalPro.length > 0 ? (
              finalPro.map((p, i) => <ProductItem key={i} pdata={p} />)
            ) : (
              <p className="text-center text-gray-500">No product found</p>
            )}
          </div>
        </main>
      </div>
    </div>
  </div>
);
}
    

function ProductItem({ pdata }) {
  return (
    <div className="shadow-lg pb-4 rounded-xl overflow-hidden">
      <img
        src={pdata.thumbnail}
        alt={pdata.title}
        className="w-full h-[220px] object-cover"
      />
      <div className="p-2">
        <h4 className="font-semibold">{pdata.title}</h4>
        <b>${pdata.price}</b>
      </div>
    </div>
  );
}

export default App;
