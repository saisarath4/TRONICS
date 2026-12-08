import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Grid, List, Search, SortAsc, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

const CATEGORIES = [
  { id: 'all', label: 'All Products', count: PRODUCTS.length },
  { id: 'power', label: 'Power & Electrical', count: PRODUCTS.filter((p) => p.category === 'power').length },
  { id: 'audio', label: 'Audio & Acoustics', count: PRODUCTS.filter((p) => p.category === 'audio').length },
  { id: 'smart-home', label: 'Smart Home & IoT', count: PRODUCTS.filter((p) => p.category === 'smart-home').length },
  { id: 'computing', label: 'Computing Gear', count: PRODUCTS.filter((p) => p.category === 'computing').length },
  { id: 'mobile', label: 'Mobile Accessories', count: PRODUCTS.filter((p) => p.category === 'mobile').length },
  { id: 'kitchen', label: 'Kitchen Electronics', count: PRODUCTS.filter((p) => p.category === 'kitchen').length },
];

const BRANDS = [...new Set(PRODUCTS.map((p) => p.brand))];
const PRICE_RANGES = [
  { label: 'Under ₹1000', min: 0, max: 1000 },
  { label: '₹1000 - ₹5000', min: 1000, max: 5000 },
  { label: '₹5000 - ₹20000', min: 5000, max: 20000 },
  { label: 'Over ₹20000', min: 20000, max: Infinity },
];

const SORT_OPTIONS = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-low', label: 'Price: Low to High' },
  { id: 'price-high', label: 'Price: High to Low' },
  { id: 'rating', label: 'Highest Rated' },
  { id: 'newest', label: 'Newest Arrivals' },
];

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { setSelectedProduct } = useStore();

  const categoryParam = searchParams.get('category') || 'all';
  const searchQuery = searchParams.get('q') || '';
  const savedParam = searchParams.get('saved');
  const priceRangeParam = searchParams.get('price');
  const brandParam = searchParams.get('brand');
  const sortParam = searchParams.get('sort') || 'featured';

  const [viewMode, setViewMode] = useState('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState(brandParam ? brandParam.split(',') : []);
  const [selectedPriceRange, setSelectedPriceRange] = useState(priceRangeParam || '');
  const [selectedSort, setSelectedSort] = useState(sortParam);

  useEffect(() => {
    const params = {};
    if (categoryParam !== 'all') params.category = categoryParam;
    if (searchQuery) params.q = searchQuery;
    if (savedParam) params.saved = savedParam;
    if (selectedBrands.length) params.brand = selectedBrands.join(',');
    if (selectedPriceRange) params.price = selectedPriceRange;
    if (selectedSort !== 'featured') params.sort = selectedSort;
    setSearchParams(params, { replace: true });
  }, [categoryParam, searchQuery, savedParam, selectedBrands, selectedPriceRange, selectedSort]);

  // Filter products
  let filteredProducts = PRODUCTS;

  if (categoryParam !== 'all') {
    filteredProducts = filteredProducts.filter((p) => p.category === categoryParam);
  }

  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filteredProducts = filteredProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.categoryLabel.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query)
    );
  }

  if (savedParam) {
    const { wishlist } = useStore();
    filteredProducts = filteredProducts.filter((p) => wishlist.includes(p.id));
  }

  if (selectedBrands.length) {
    filteredProducts = filteredProducts.filter((p) => selectedBrands.includes(p.brand));
  }

  if (selectedPriceRange) {
    const range = PRICE_RANGES.find((r) => r.label === selectedPriceRange);
    if (range) {
      filteredProducts = filteredProducts.filter((p) => p.price >= range.min && p.price <= range.max);
    }
  }

  // Sort products
  filteredProducts = [...filteredProducts].sort((a, b) => {
    switch (selectedSort) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return new Date(b.addedDate) - new Date(a.addedDate);
      default:
        return 0;
    }
  });

  const toggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const clearFilters = () => {
    setSelectedBrands([]);
    setSelectedPriceRange('');
    setSelectedSort('featured');
  };

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <h1 className="section-title">Electronic Products</h1>
          <p>
            Genuine electronics, home appliances and mobile accessories at best prices. {filteredProducts.length}{' '}
            products found.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="shop-layout">
            {/* Filters Panel */}
            <aside className="filter-panel">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Filters</h3>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={clearFilters}
                  disabled={!selectedBrands.length && !selectedPriceRange}
                >
                  Clear All
                </button>
              </div>

              <div className="filter-group">
                <h4>Category</h4>
                <div className="filter-pill-list">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      className={`filter-pill ${categoryParam === cat.id ? 'active' : ''}`}
                      onClick={() => setSearchParams({ ...Object.fromEntries(searchParams), category: cat.id })}
                    >
                      {cat.label}
                      <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{cat.count}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <h4>Brand</h4>
                <div className="filter-pill-list">
                  {BRANDS.map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      className={`filter-pill ${selectedBrands.includes(brand) ? 'active' : ''}`}
                      onClick={() => toggleBrand(brand)}
                    >
                      {brand}
                      <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                        {PRODUCTS.filter((p) => p.brand === brand).length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <h4>Price Range</h4>
                <div className="filter-pill-list">
                  {PRICE_RANGES.map((range) => (
                    <button
                      key={range.label}
                      type="button"
                      className={`filter-pill ${selectedPriceRange === range.label ? 'active' : ''}`}
                      onClick={() =>
                        setSelectedPriceRange(selectedPriceRange === range.label ? '' : range.label)
                      }
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <h4>Sort By</h4>
                <div className="filter-pill-list">
                  {SORT_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      className={`filter-pill ${selectedSort === option.id ? 'active' : ''}`}
                      onClick={() => setSelectedSort(option.id)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div>
              <div className="shop-toolbar">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setMobileFiltersOpen(true)}
                    style={{ display: 'none' }}
                  >
                    <Filter size={14} />
                    Filters
                  </button>
                  <div style={{ fontSize: '0.9rem', color: '#475569' }}>
                    Showing <strong>{filteredProducts.length}</strong> products
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <button
                      type="button"
                      className={`icon-btn ${viewMode === 'grid' ? 'active' : ''}`}
                      onClick={() => setViewMode('grid')}
                      aria-label="Grid view"
                      title="Grid view"
                    >
                      <Grid size={16} />
                    </button>
                    <button
                      type="button"
                      className={`icon-btn ${viewMode === 'list' ? 'active' : ''}`}
                      onClick={() => setViewMode('list')}
                      aria-label="List view"
                      title="List view"
                    >
                      <List size={16} />
                    </button>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <SortAsc size={16} color="#64748b" />
                    <select
                      className="select-input"
                      style={{ width: 160 }}
                      value={selectedSort}
                      onChange={(e) => setSelectedSort(e.target.value)}
                    >
                      {SORT_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {filteredProducts.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                  <Search size={48} color="#cbd5e1" style={{ marginBottom: 16 }} />
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: 8 }}>No products found</h3>
                  <p style={{ color: '#64748b', maxWidth: 400, margin: '0 auto 20px' }}>
                    Try adjusting your filters or search query.
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={clearFilters}
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div
                  className={
                    viewMode === 'grid'
                      ? 'products-grid products-grid-3'
                      : 'products-grid'
                  }
                  style={viewMode === 'list' ? { gridTemplateColumns: '1fr', gap: 16 } : {}}
                >
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      layout={viewMode}
                      onViewDetails={() => setSelectedProduct(product)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filters Modal */}
      {mobileFiltersOpen && (
        <div className="overlay-backdrop" onClick={() => setMobileFiltersOpen(false)}>
          <div
            className="cart-drawer"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: 300 }}
          >
            <div className="drawer-header">
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Filters</h3>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X size={20} />
              </button>
            </div>
            <div className="drawer-body">
              {/* Mobile filter content would go here */}
            </div>
          </div>
        </div>
      )}
    </>
  );
}