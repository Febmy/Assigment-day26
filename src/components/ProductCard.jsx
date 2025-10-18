
const pastelColors = ["#FDE7E7", "#E8EEF9", "#E8F3FF", "#FDEDE3"];

export default function ProductCard({ image, name, price, pastelIndex = 0 }) {
  return (
    <article className="rounded-xl overflow-hidden bg-white border hover:shadow transition">
      <div
        className={`aspect-[4/3] bg-[${
          pastelColors[pastelIndex % pastelColors.length]
        }] grid place-items-center`}
      >
        <img src={image} alt={name} className="w-[70%] h-auto object-cover" />
      </div>
      <div className="p-4 text-center">
        <h4 className="font-medium">{name}</h4>
        <p className="text-sm text-gray-600">Price {price}</p>
      </div>
    </article>
  );
}
