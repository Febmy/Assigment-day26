// src/components/Testimonials.jsx
export default function Testimonials({ testimonials = [] }) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold text-center">
          What our <span className="text-purple-600">customer</span> says
        </h2>

        <div className="max-w-4xl mx-auto mt-8 rounded-xl border bg-yellow-100 p-6">
          <div className="flex gap-3">
            <span className="text-3xl">“</span>
            <p className="text-sm md:text-base leading-relaxed">
              Lorem ipsum is simply dummy text of the printing and typesetting
              industry. Lorem ipsum has been the industry's standard dummy text
              ever since the 1500s...
            </p>
          </div>

          <div className="flex items-center gap-3 mt-5">
            {testimonials.slice(0, 5).map((t, i) => (
              <img
                key={i}
                src={t.avatar}
                alt={t.name}
                className="w-10 h-10 rounded-full object-cover"
              />
            ))}
            <div className="ml-auto text-right">
              <div className="font-medium">Scarlett Thomas</div>
              <div className="text-gray-600 text-sm">Singapore</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
