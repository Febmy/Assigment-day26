export default function TestimonialCard({ text, name, location, image }) {
  return (
    <div className="bg-yellow-100 p-6 rounded-lg shadow-md max-w-lg mx-auto">
      <p className="italic text-gray-700 mb-4">"{text}"</p>
      <div className="flex items-center gap-4">
        <img src={image} alt={name} className="w-12 h-12 rounded-full" />
        <div>
          <p className="font-semibold">{name}</p>
          <p className="text-sm text-gray-500">{location}</p>
        </div>
      </div>
    </div>
  );
}
