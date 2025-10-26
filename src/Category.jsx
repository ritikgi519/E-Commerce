import React from "react";

function Category({ finalCategory, setcatName }) {
  return (
    <div>
      <h3 className="text-xl font-bold mb-4 border-b pb-2 text-gray-700">
        Product Categories
      </h3>
      <ul className="flex flex-col gap-2">
        {finalCategory && finalCategory.length > 0 ? (
          finalCategory.map((v, i) => (
            <li
              key={i}
              onClick={() => setcatName(v.slug)}
              className="bg-gray-200 hover:bg-gray-300 p-2 rounded-md cursor-pointer transition"
            >
              {v.name}
            </li>
          ))
        ) : (
          <li className="text-gray-500">Loading categories...</li>
        )}
      </ul>
    </div>
  );
}

export default Category;
