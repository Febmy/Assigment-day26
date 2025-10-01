// src/components/Footer.jsx
export default function Footer({ brand, columns, contacts }) {
  return (
    <footer className="pt-16 pb-10 bg-gray-50 border-t">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">
        <div>
          <h4 className="text-2xl font-semibold">{brand}</h4>
          <p className="text-sm text-gray-600 mt-2">
            Lorem ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>
          <div className="flex items-center gap-3 mt-4 text-purple-600">
            <i className="i-ph-instagram-logo"></i>
            <i className="i-ph-facebook-logo"></i>
            <i className="i-ph-twitter-logo"></i>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h5 className="font-semibold mb-3">{col.title}</h5>
            <ul className="space-y-2 text-sm text-gray-600">
              {col.items.map((it) => (
                <li key={it}>
                  <a href="#" className="hover:text-purple-600">
                    {it}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h5 className="font-semibold mb-3">Contact Us</h5>
          <ul className="text-sm text-gray-600 space-y-1">
            {(contacts ?? []).map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-10 text-xs text-gray-500">
        © {new Date().getFullYear()} {brand}. All rights reserved.
      </div>
    </footer>
  );
}
