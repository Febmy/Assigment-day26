const pastel = [
  "bg-[#FDE7E7]", // pink
  "bg-[#E8EEF9]", // light blue-gray
  "bg-[#E8F3FF]", // sky
  "bg-[#FDEDE3]", // peach
];

export default function ProductCard({ image, name, price, pastelIndex = 0 }) {
  return (
    <article className="rounded-xl overflow-hidden bg-white border hover:shadow transition">
      <div
        className={`aspect-[4/3] ${
          pastel[pastelIndex % pastel.length]
        } grid place-items-center`}
      >
        <img src={image} alt={name} className="w-[70%] h-auto object-contain" />
      </div>
      <div className="p-4 text-center">
        <h4 className="font-medium">{name}</h4>
        <p className="text-sm text-gray-600">Price {price}</p>
      </div>
    </article>
  );
}
