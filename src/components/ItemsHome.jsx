import React from 'react'
import { itemsHomeStyles } from '../assets/dummyStyles'
import BannerHome from './BannerHome'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../CartContext'
import { useEffect } from 'react'
import { categories, products } from '../assets/dummyData'
import { FaShoppingCart, FaThList, FaMinus, FaPlus } from 'react-icons/fa'
import { FaChevronRight } from 'react-icons/fa'

const ItemsHome = () => {

    const [activeCategory, setActiveCategory] = React.useState(() => {
        return localStorage.getItem('activeCategory') || 'All';
    });

    useEffect(() => {
        localStorage.setItem('activeCategory', activeCategory)
    }, [activeCategory]);

    const navigate = useNavigate();
    const { cart, addToCart, updateQuantity, removeFromCart } = useCart();
    const [searchTerm, setSearchTerm] = React.useState("");

    const productMatchesSearch = (products, term) => {
        if (!term) return true;
        const cleanTerm = term.toLowerCase().trim();
        const searchWords = cleanTerm.split(/\s+/);
        return searchWords.every(word =>
            products.name.toLowerCase().includes(word)
        );
    };

    const searchedProducts = searchTerm
        ? products.filter((product) => productMatchesSearch(product, searchTerm))
        : (activeCategory === 'All'
            ? products
            : products.filter((product) => product.category === activeCategory)
        );

    const getQuantity = (productId) => {
        const item = cart.find((ci) => ci.id === productId);
        return item ? item.quantity : 0;
    };

    const handleIncrease = (product) => {
        addToCart(product, 1);
    };

    const handleDecrease = (product) => {
        const qty = getQuantity(product.id);
        if (qty <= 1) {
            removeFromCart(product.id);
        } else {
            updateQuantity(product.id, qty - 1);
        }
    };

    const redirectToItemsPage = () => {
        navigate('/items', { state: { category: activeCategory } });
    }

    const handleSearch = (term) => {
        setSearchTerm(term);
    };

    const sidebar = [
        {
            name: 'All Items',
            icon: <FaThList className='text-lg' />,
            value: 'All'
        },
        ...categories.map((cat) => ({
            ...cat,
            value: cat.name
        }))
    ];

    return (
        <div className={itemsHomeStyles.page}>
            <BannerHome onSearch={handleSearch} />

            <div className='flex flex-col lg:flex-row flex-1'>

                {/* Sidebar */}
                <aside className={itemsHomeStyles.sidebar}>
                    <div className={itemsHomeStyles.sidebarHeader} />

                    <h1
                        style={{
                            fontFamily: "'Playfair Display', serif",
                            textShadow: "2px 2px 4px rgba(0,0,0,0.2)"
                        }}
                        className={itemsHomeStyles.sidebarTitle}
                    >
                        Fresh Cart
                    </h1>

                    <div className={itemsHomeStyles.sidebarContent} />

                    <div className={itemsHomeStyles.categoryList}>
                        <ul className='space-y-3'>
                            {sidebar.map((category) => (
                                <li key={category.name}>
                                    <button
                                        onClick={() => {
                                            setActiveCategory(category.value);
                                            setSearchTerm("");
                                        }}
                                        className={`${itemsHomeStyles.categoryItem} ${activeCategory === category.value && !searchTerm
                                            ? itemsHomeStyles.activeCategoryItem
                                            : itemsHomeStyles.inactiveCategoryItem
                                            }`}
                                    >
                                        <div className={itemsHomeStyles.categoryIcon}></div>
                                        <span className={itemsHomeStyles.categoryName}>
                                            {category.name}
                                        </span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </aside>

                {/* Main content */}
                <main className={itemsHomeStyles.mainContent}>

                    {/* Mobile categories */}
                    <div className={itemsHomeStyles.mobileCategories}>
                        <div className='flex space-x-4'>
                            {sidebar.map((cat) => (
                                <button
                                    key={cat.name}
                                    onClick={() => {
                                        setActiveCategory(cat.value);
                                        setSearchTerm("");
                                    }}
                                    className={`${itemsHomeStyles.mobileCategoryItem} ${activeCategory === cat.value && !searchTerm
                                        ? itemsHomeStyles.activeMobileCategory
                                        : itemsHomeStyles.inactiveMobileCategory
                                        }`}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Search result */}
                    {searchTerm && (
                        <div className={itemsHomeStyles.searchResults}>
                            <div className='flex items-center justify-center'>
                                <span className='text-emerald-700 font font-medium'>
                                    Search Results for <span className='font-bold'>"{searchTerm}"</span>
                                </span>
                                <button
                                    onClick={() => setSearchTerm("")}
                                    className='ml-4 text-sm text-emerald-500 underline hover:text-emerald-700 p-1'
                                >
                                    Clear Search
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Section title */}
                    <div className='text-center mb-6'>
                        <h2
                            className={itemsHomeStyles.sectionTitle}
                            style={{
                                fontFamily: "'Playfair Display', serif",
                                textShadow: "2px 2px 4px rgba(0,0,0,0.2)"
                            }}
                        >
                            {searchTerm
                                ? `Results for "${searchTerm}"`
                                : (activeCategory === 'All'
                                    ? 'Featured Products'
                                    : `Best ${activeCategory}`)}
                        </h2>

                        <div className={itemsHomeStyles.sectionDivider} />
                    </div>

                    {/* Product grid */}
                    <div className={itemsHomeStyles.productGrid}>
                        {searchedProducts.length > 0 ? (
                            searchedProducts.map((product) => {
                                const qty = getQuantity(product.id);

                                return (
                                    <div key={product.id} className={itemsHomeStyles.productCard}>
                                        <div className={itemsHomeStyles.imageContainer}>
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className={itemsHomeStyles.productImage}
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.parentNode.innerHTML = `
                                                        <div class='w-full flex items-center justify-center bg-gray-200'>
                                                            <span class='text-gray-500 text-sm'>Image Not Available</span>
                                                        </div>`;
                                                }}
                                            />
                                        </div>

                                        <div className={itemsHomeStyles.productContent}>
                                            <h3 className={itemsHomeStyles.productTitle}>
                                                {product.name}</h3>
                                            <div className="flex justify-between items-center mt-3">
                                            <div>
                                                <p className={itemsHomeStyles.productPrice}>
                                                    Rs {product.price.toFixed(2)}
                                                </p>
                                                <span className={itemsHomeStyles.oldPrice}>
                                                    Rs{(product.price * 1.2).toFixed(2)}
                                                </span>
                                            </div>

                                            {qty === 0 ? (
                                                <button
                                                    onClick={() => handleIncrease(product)}
                                                    className={itemsHomeStyles.addButton}
                                                >
                                                    <FaShoppingCart className='mr-2' /> Pick This
                                                </button>
                                            ) : (
                                                <div className={itemsHomeStyles.quantityControls}>
                                                    <button
                                                        onClick={() => handleDecrease(product)}
                                                        className={itemsHomeStyles.quantityButton}
                                                    >
                                                        <FaMinus />
                                                    </button>

                                                    <span className='font-bold'>{qty}</span>

                                                    <button
                                                        onClick={() => handleIncrease(product)}
                                                        className={itemsHomeStyles.quantityButton}
                                                    >
                                                        <FaPlus />
                                                    </button>
                                                </div>
                                            )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        ) :(
                            <div className={itemsHomeStyles.noProducts}>
                                <div className={itemsHomeStyles.noProductsText}>
                                    No products found.

                                </div>
                                <button onClick={() => 
                                    setSearchTerm("")}
                                    className={itemsHomeStyles.clearSearchButton}>
                                    Clear Search
                                </button>
                            </div>
                        )}
                    </div>
                    {/* view all button */}
                    {!searchTerm && (
                        <div className='text-center'>
                            <button onClick={redirectToItemsPage}
                                className={itemsHomeStyles.viewAllButton}>
                                View All Products {activeCategory === 'All' ? 'Products' : `${activeCategory}`}
                                <FaChevronRight className='ml-3'/>
                            </button>
                        </div>
                    )}


                </main>
            </div>
        </div>
    );
}

export default ItemsHome
