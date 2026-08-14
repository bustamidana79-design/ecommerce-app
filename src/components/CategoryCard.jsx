import { Link } from "react-router-dom";
import "./CategoryCard.css";

function CategoryCard({ category, image }) {
  return (
    <Link to={`/?category=${encodeURIComponent(category)}`} className="category-card">
      <div className="category-image-wrap">
        <img src={image} alt={category} />
      </div>
      <p className="category-name">{category}</p>
    </Link>
  );
}

export default CategoryCard;
