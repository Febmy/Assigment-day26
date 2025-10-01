export default function CollectionCard({ image, alt }) {
  return (
    <div className="rounded-xl overflow-hidden">
      <img src={image} alt={alt} className="w-full h-full object-cover" />
    </div>
  );
}
