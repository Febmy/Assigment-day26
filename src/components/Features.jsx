// src/components/Features.jsx
import FeatureCard from "./FeatureCard";

export default function Features({ features }) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">
        {/* kiri: judul + 3 kartu */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Know about best <span className="text-purple-600">feature</span> in shoes.
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {features.map((f, i) => (
              <FeatureCard key={i} {...f} />
            ))}
          </div>
        </div>

        {/* kanan: ilustrasi lingkaran + sepatu */}
        <div className="relative max-w-md mx-auto">
          <div className="aspect-square rounded-full bg-gradient-to-br from-purple-500 via-pink-400 to-orange-300" />
          <img
            src="/assets/feature-shoe.png"
            alt="feature"
            className="absolute -right-6 top-1/2 -translate-y-1/2 w-[85%] drop-shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}

// src/components/FeatureCard.jsx
