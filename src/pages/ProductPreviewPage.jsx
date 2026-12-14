
import { Link, useParams } from 'react-router-dom';

import {
  getProductBySlug,
} from '../services/productService';

import {
  formatCurrency,
} from '../utils/formatCurrency';

function ProductPreviewPage() {
  const { slug } = useParams();

  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <main className="placeholder-page">
        <div className="container placeholder-content">
          <span className="eyebrow">
            BLOOMORA
          </span>

          <h1>Product not found</h1>

          <p>
            The product you are looking for
            does not exist.
          </p>

          <Link
            to="/shop"
            className="primary-button"
          >
            Explore Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="placeholder-page">
      <div className="container placeholder-content">
        <span className="eyebrow">
          {product.categoryName}
        </span>

        <h1>{product.name}</h1>

        <p>{product.description}</p>

        <p>
          <strong>
            {formatCurrency(product.price)}
          </strong>
        </p>

        <p>
          {product.stock > 0
            ? 'In stock'
            : 'Currently out of stock'}
        </p>

        <p>
          Full product details and shopping
          functionality are coming soon.
        </p>

        <Link
          to="/"
          className="primary-button"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}

export default ProductPreviewPage;
