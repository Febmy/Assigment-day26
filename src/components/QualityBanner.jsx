// src/components/QualityBanner.jsx
export default function QualityBanner() {
  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative overflow-hidden rounded-[32px]">
          {/* gradient background */}
          <div className="h-full w-full absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-400 to-orange-300 opacity-90" />
          <img
            src="/assets/quality-shoe-left.png"
            alt=""
            className="absolute left-[-20px] -top-8 w-64 rotate-[-8deg] drop-shadow-xl"
          />
          <img
            src="/assets/quality-shoe-right.png"
            alt=""
            className="absolute right-[-20px] bottom-[-20px] w-64 rotate-[8deg] drop-shadow-xl"
          />

          <div className="relative grid md:grid-cols-2 gap-8 px-6 md:px-12 py-12 items-center">
            <img
              src="/assets/quality-hero.png"
              alt="quality"
              className="w-full max-w-md rounded-[24px]"
            />
            <div className="text-white">
              <h3 className="text-3xl font-semibold">
                We provide <span className="text-white/90">high quality</span>{" "}
                footwear
              </h3>
              <p className="mt-3 text-white/90">
                Lorem ipsum is simply dummy text of the printing and typesetting
                industry...
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

