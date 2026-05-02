import React from "react";
import ProductCard from "./ProductCard";

const ProductSection = ({ title, products }) => {
  if (!products || products.length === 0) return null;

  return (
    <section className="mb-8">
      {/* 🧲 Título */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-white">
          {title}
        </h2>
      </div>

      {/* 🛍 Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductSection;