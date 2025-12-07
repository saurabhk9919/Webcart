import React, { useEffect } from 'react';
import { itemsPageStyles } from '../assets/dummyStyles';
import { FaArrowRight, FaMinus, FaPlus, FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiChevronUp, FiChevronDown, FiSearch } from 'react-icons/fi';
import { groceryData } from "../assets/dummyDataItem.jsx";


const ProductCard = ({ item }) => {
  const { cart, addToCart, removeFromCart, updateQuantity } = useCart();
  const cartItem = cart.find((ci) => ci.id === item.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const handleAddToCart = () => {
    addToCart(item);
  };

  const handleIncrement = () => {
    if (quantity === 0) {
      addToCart(item);
    } else {
      updateQuantity(item.id, quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 0) {
      removeFromCart(item.id);
    } else if (quantity > 1) {
      updateQuantity(item.id, quantity - 1);
    }
  };

  return (
    <div className={itemsPageStyles.cardContent}>
      <div className={itemsPageStyles.imageContainer}>
        <img src={item.image} alt={item.name} className={itemsPageStyles.productImage} />
      </div>

      <div className={itemsPageStyles.cardContent}>
        <div className={itemsPageStyles.titleContainer}>
          <h3 className={itemsPageStyles.productTitle}>{item.name}</h3>
          <span className={itemsPageStyles.organicTag}>Organic</span>
        </div>

        <p className={itemsPageStyles.productDescription}>
          {item.description ||
            `Fresh Organic Produce ${item.name.toLowerCase()} source locally`}
        </p>

        <div className={itemsPageStyles.priceContainer}>
          <span className={itemsPageStyles.currentPrice}>Rs {item.price.toFixed(2)}</span>
          <span className={itemsPageStyles.oldPrice}>Rs {(item.price * 1.2).toFixed(2)}</span>
        </div>

        <div className="mt-3">
          {quantity > 0 ? (
            <div className={itemsPageStyles.quantityControls}>
              <button
                onClick={handleDecrement}
                className={`${itemsPageStyles.quantityButtonLeft}`}
              >
                <FaMinus />
              </button>

              <span className={itemsPageStyles.quantityValue}>{quantity}</span>

              <button
                onClick={handleIncrement}
                className={itemsPageStyles.quantityButtonRight}
              >
                <FaPlus />
              </button>
            </div>
          ) : (
            <button onClick={handleAddToCart} className={itemsPageStyles.addButton}>
              <span>Add to Cart</span>
              <span className={itemsPageStyles.addButtonArrow}>
                <FaArrowRight />
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const Item = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = React.useState('');
  const location = useLocation();
  const [expandedCategories, setExpandedCategories] = React.useState({});
  const [allExpanded, setAllExpanded] = React.useState(false);

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const search = queryParams.get('search');
    if (search) {
      setSearchTerm(search);
    }
  }, [location]);

  const itemMatchesSearch = (item, Term) => {
    if (!Term) return true;
    const cleanedTerm = Term.trim().toLowerCase();
    const searchWords = cleanedTerm.split(/\s+/);

    return searchWords.every((word) =>
      item.name.toLowerCase().includes(word)
    );
  };

  const filteredData = searchTerm
    ? groceryData
        .map((category) => ({
          ...category,
          items: category.items.filter((item) => itemMatchesSearch(item, searchTerm)),
        }))
        .filter((category) => category.items.length > 0)
    : groceryData;

    // Clear search 
  const clearSearch = () => {
    setSearchTerm('');
    navigate('/items');
  };

  const toggleCategory = (categoryId) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  const toggleAllCategories = () => {
    if (allExpanded) {
      setExpandedCategories({});
    } else {
      const expanded = {};
      groceryData.forEach((category) => {
        expanded[category.id] = true;
      });
      setExpandedCategories(expanded);
    }
    setAllExpanded(!allExpanded);
  };

  return (
    <div className={itemsPageStyles.page}>
      <div className={itemsPageStyles.container}>
        <header className={itemsPageStyles.header}>
          <Link to="/items" className={itemsPageStyles.backLink}>
            <FaArrowLeft className="mr-2" />
            <span>Back</span>
          </Link>

          <h1 className={itemsPageStyles.mainTitle}>
            <span className={itemsPageStyles.titleSpan}>Fresh</span> Products
          </h1>

          <p className={itemsPageStyles.subtitle}>
            Explore our wide range of fresh and organic products, carefully sourced
            to ensure quality and sustainability.
          </p>

          <div className={itemsPageStyles.titleDivider}>
            <div className={itemsPageStyles.dividerLine} />
          </div>
        </header>

        {/* Search bar */}
        <div className={itemsPageStyles.searchContainer}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (searchTerm.trim()) {
                navigate(`/items?search=${encodeURIComponent(searchTerm)}`);
              }
            }}
            className={itemsPageStyles.searchForm}
          >
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className={itemsPageStyles.searchInput}
            />
            <button type="submit" className={itemsPageStyles.searchButton}>
              <FiSearch className="h-5 w-5" />
            </button>
          </form>
        </div>

        <div className="flex justify-center mb-10">
          <button onClick={toggleAllCategories} className={itemsPageStyles.expandButton}>
            <span className="mr-2 font-medium">
              {allExpanded ? 'Collapse All' : 'Expand All'}
            </span>
            <span>
              {allExpanded ? (
                <FaMinus className="text-lg" />
              ) : (
                <FaPlus className="text-lg" />
              )}
            </span>
          </button>
        </div>

        {/* FIXED SYNTAX HERE */}
        {
          filteredData.length > 0 ? (
            filteredData.map((category) => {
              const isExpanded = expandedCategories[category.id] || allExpanded;
              const visibleItems = isExpanded
                ? category.items
                : category.items.slice(0, 4);
              const hasMoreItems = category.items.length > 4;

              return (
                <section
                  key={category.id}
                  className={itemsPageStyles.categorySection}
                >
                  <div className={itemsPageStyles.categoryHeader}>
                    <h2 className={itemsPageStyles.categoryTitle}>
                      {category.name}
                    </h2>
                    <div className={itemsPageStyles.categoryDivider}></div>
                  </div>

                  <div className={itemsPageStyles.productsGrid}>
                    {visibleItems.map((item) => (
                      <ProductCard key={item.id} item={item} />
                    ))}
                  </div>

                  {hasMoreItems && (
                    <div className="flex justify-center mt-8">
                      <button
                        onClick={() => toggleCategory(category.id)}
                        className={itemsPageStyles.showMoreButton}
                      >
                        <span className="mr-2 font-medium">
                          {isExpanded
                            ? `Show Less ${category.name}`
                            : `Show More ${category.name}(${category.items.length - 4}+)`}
                        </span>
                        {isExpanded ? (
                          <FiChevronUp className="text-lg" />
                        ) : (
                          <FiChevronDown className="text-lg" />
                        )}
                      </button>
                    </div>
                  )}
                </section>
              );
            })
          ) : (
            <div className={itemsPageStyles.noProductsContainer}>
                <div className={itemsPageStyles.noProductsCard}>
                    <div className={itemsPageStyles.noProductsIcon}>
                        <FiSearch className="h-16 w-16 mx-auto" />
                    </div>
                    <h3 className={itemsPageStyles.noProductsTitle}>No Products Found</h3>
                    <p className={itemsPageStyles.noProductsText}>
                        We couldn't find any products matching your search.
                    </p>
                        <button onClick={clearSearch} className={itemsPageStyles.clearSearchButton}>
                            Clear Search
                        </button>

                </div>
            </div>
          )
        }
      </div>
    </div>
  );
};

export default Item;
