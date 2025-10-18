// src/components/Newsletter.jsx
export default function Newsletter({ title, placeholder, buttonText }) {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-purple-600 via-pink-400 to-orange-300 px-6 md:px-12 py-12">
          <h3 className="text-white text-2xl md:text-3xl font-semibold">
            {title}
          </h3>
          <form
            className="mt-6 max-w-xl bg-white rounded-full overflow-hidden flex"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              className="flex-1 px-5 py-3 outline-none"
              type="email"
              placeholder={placeholder}
              required
            />
            <button className="px-6 py-3 font-medium"> {buttonText} → </button>
          </form>
        </div>
      </div>
    </section>
  );
}
