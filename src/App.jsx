// src/App.jsx
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import TopSelling from "./components/TopSelling";
import QualityBanner from "./components/QualityBanner";
import Collection from "./components/Collection";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

import { features } from "./data/features";
import { products } from "./data/products";
import { collections } from "./data/collections";
import { testimonials } from "./data/testimonials";
import { footerData } from "./data/footer";

export default function App() {
  return (
    <div className="font-sans text-gray-900">
      <Navbar />

      <Hero
        subtitle="Production and sale of the best shoe of various types for travel lovers. Feel the tightness and comfort of these items."
        ctaText="Open Catalog"
        ctaLink="#products"
      />

      <Features features={features} />

      <TopSelling id="products" products={products} />

      <QualityBanner />

      <Collection collections={collections} />

      <Testimonials testimonials={testimonials} />

      <Newsletter
        title="Let us send you offering"
        placeholder="Input your email address in here"
        buttonText="Send"
      />

      <Footer {...footerData} />
    </div>
  );
}
