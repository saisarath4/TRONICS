import { Eye, Heart, ShoppingCart, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product, layout = 'grid', onViewDetails }) {
  const { wishlist, toggleWishlist, addToCart, setSelectedProduct } = useStore();
  const isSaved = wishlist.includes(product.id);

  const handleViewDetails = (e) => {
    e?.stopPropagation();
    if (onViewDetails) {
      onViewDetails();
    } else {
      setSelectedProduct(product);
    }
  };

  if (layout === 'list') {
    return (
      <article className="product-card" style={{ flexDirection: 'row', height: 180 }}>
        <div
          className="product-media"
          onClick={handleViewDetails}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleViewDetails();
            }
          }}
          aria-label={`View specifications for ${product.name}`}
          style={{ width: 200, flexShrink: 0 }}
        >
          <img src={product.image} alt={product.name} loading="lazy" />
          {product.badge && <span className="product-badge">{product.badge}</span>}
        </div>

        <div className="product-body" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="product-meta-row">
              <span>{product.categoryLabel}</span>
              <span className="product-rating">
                <Star size={14} fill="#f59e0b" color="#f59e0b" />
                {product.rating.toFixed(1)} ({product.reviews})
              </span>
            </div>

            <h3 className="product-title" onClick={handleViewDetails} style={{ cursor: 'pointer' }}>
              {product.name}
            </h3>

            <p className="product-desc">{product.shortDescription}</p>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
              <div className="product-price-row">
                <span className="product-price">₹{product.price.toLocaleString('en-IN')}</span>
                {product.originalPrice && (
                  <span className="product-old-price">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                )}
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className={`wishlist-btn ${isSaved ? 'active' : ''}`}
                  style={{ position: 'static' }}
                  aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist(product.id);
                  }}
                >
                  <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
                </button>
                <button
                  type="button"
                  className="btn btn-dark btn-sm"
                  onClick={() => addToCart(product, 1)}
                >
                  <ShoppingCart size={15} />
                  Add to Cart
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  aria-label={`Quick specs for ${product.name}`}
                  onClick={handleViewDetails}
                  title="View Specs"
                >
                  <Eye size={15} />
                  Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="product-card">
      <div
        className="product-media"
        onClick={handleViewDetails}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleViewDetails();
          }
        }}
        aria-label={`View specifications for ${product.name}`}
      >
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          type="button"
          className={`wishlist-btn ${isSaved ? 'active' : ''}`}
          aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
        >
          <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="product-body">
        <div className="product-meta-row">
          <span>{product.categoryLabel}</span>
          <span className="product-rating">
            <Star size={14} fill="#f59e0b" color="#f59e0b" />
            {product.rating.toFixed(1)} ({product.reviews})
          </span>
        </div>

        <h3 className="product-title" onClick={handleViewDetails}>
          {product.name}
        </h3>

        <p className="product-desc">{product.shortDescription}</p>

        <div className="product-price-row">
          <span className="product-price">₹{product.price.toLocaleString('en-IN')}</span>
          {product.originalPrice && (
            <span className="product-old-price">₹{product.originalPrice.toLocaleString('en-IN')}</span>
          )}
        </div>

        <div className="product-actions">
          <button
            type="button"
            className="btn btn-dark btn-sm"
            onClick={() => addToCart(product, 1)}
          >
            <ShoppingCart size={15} />
            Add to Cart
          </button>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            aria-label={`Quick specs for ${product.name}`}
            onClick={handleViewDetails}
            title="View Specs"
          >
            <Eye size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
