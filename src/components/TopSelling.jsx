// src/components/TopSelling.jsx
import ProductCard from "./ProductCard";

export default function TopSelling({ id, products }) {
  return (
    <section id={id} className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold text-center">
          A <span className="text-purple-600">top-selling</span> product
        </h2>
        <p className="text-center text-gray-600 mt-2 max-w-3xl mx-auto">
          Lorem ipsum is simply dummy text of the printing and typesetting
          industry.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {products.map((p, i) => (
            <ProductCard key={p.id} {...p} pastelIndex={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
