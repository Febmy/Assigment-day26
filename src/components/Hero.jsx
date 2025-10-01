// src/components/Hero.jsx
export default function Hero({ subtitle, ctaText, ctaLink }) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
          Comfort awaits <span className="text-purple-600">everyday</span>
        </h1>
        <p className="mt-4 text-gray-600 max-w-xl">{subtitle}</p>
        <a
          href={ctaLink}
          className="mt-6 inline-block px-5 py-3 rounded-lg bg-yellow-400 font-medium hover:brightness-95"
        >
          {ctaText}
        </a>
      </div>

      <div className="relative">
        <img
          src="/src/assets/hero-shoe.png"
          alt="Hero shoe"
          className="w-full h-auto object-contain"
        />
      </div>
    </section>
  );
}
