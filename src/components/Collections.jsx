import coll1 from "../assets/collection-1.png";
export default function Collections({ images = [], Section = "section" }) {
  const Wrapper = Section;

  return (
    <Wrapper id="collections" className="py-16">
      <h3 className="text-center text-lg md:text-xl text-slate-800">
        Our <span className="text-violet-700 font-semibold">favorite</span>{" "}
        collections
      </h3>
      <div className="grid md:grid-cols-3 gap-5 mt-8">
        {images.map((src, i) => (
          <img src={coll1} alt="Collection" className="..." />
        ))}
      </div>
    </Wrapper>
  );
}
