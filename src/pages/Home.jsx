import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { fetchProducts } from "../api/store";
import ProductCard from "../components/ProductCard";
import CategoryCard from "../components/CategoryCard";
import HeroCarousel from "../components/HeroCarousel";
import TopRatedProducts from "../components/TopRatedProducts";
import "./Home.css";

function Home() {
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get("search") || "";
  const activeCategory = searchParams.get("category") || "";

  const [status, setStatus] = useState("loading");
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    fetchProducts()
      .then((data) => {
        setAllProducts(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  const isFiltering = Boolean(searchTerm || activeCategory);

  const visibleProducts = allProducts.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory ? product.category === activeCategory : true;
    return matchesSearch && matchesCategory;
  });

  const categories = [...new Set(allProducts.map((product) => product.category))];
  const categoryThumbnails = categories.map((category) => ({
    category,
    image: allProducts.find((product) => product.category === category)?.image,
  }));

  if (status === "loading") {
    return <p className="status-text">Loading products...</p>;
  }

  if (status === "error") {
    return <p className="status-text">Could not load products. Please try again later.</p>;
  }

  return (
    <main>
      {!isFiltering && <HeroCarousel slides={allProducts.slice(0, 3)} />}

      {!isFiltering && (
        <section className="home-section">
          <h2 className="section-title">Featured Categories</h2>
          <div className="category-grid">
            {categoryThumbnails.map(({ category, image }) => (
              <CategoryCard key={category} category={category} image={image} />
            ))}
          </div>
        </section>
      )}

      <section className="home-section">
        <h2 className="section-title">
          {isFiltering
            ? `Results (${visibleProducts.length})`
            : "Featured Products"}
        </h2>

        {isFiltering && (
          <Link to="/" className="clear-filters-link">
            &larr; Clear filters
          </Link>
        )}

        {visibleProducts.length === 0 ? (
          <p className="status-text">No products match your search.</p>
        ) : (
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {!isFiltering && <TopRatedProducts products={allProducts} />}
    </main>
  );
}

export default Home;
