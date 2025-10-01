import CollectionCard from "./CollectionCard";

export default function Collection({ collections }) {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h3 className="text-center text-2xl md:text-3xl font-semibold">
          Our <span className="text-purple-600">favorite</span> collections
        </h3>
        <p className="text-center text-gray-600 mt-2 max-w-2xl mx-auto">
          Lorem ipsum is simply dummy text of the printing and typesetting
          industry.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {collections.map((c) => (
            <CollectionCard key={c.id} {...c} />
          ))}
        </div>
      </div>
    </section>
  );
}
