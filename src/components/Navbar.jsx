import React, { useState, useRef, useEffect, use } from 'react';
import { navbarStyles } from '../assets/dummyStyles'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/logo.png'
import { navItems } from '../assets/Dummy';
import { useNavigate } from "react-router-dom";
import { FiUser, FiX, FiMenu } from "react-icons/fi";
import { useCart } from "../CartContext";
import { FaOpencart } from "react-icons/fa";




const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount } = useCart();

  const [scrolled, setScrolled] = useState(false);
  const [activePath, setActivePath] = useState(location.pathname);
  const [isOpen, setIsOpen] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  const prevCartCountRef = useRef(cartCount);
  const [activeTab, setActiveTab] = useState("home");


  const [isLoggedIn, setIsLoggedIn] = useState(Boolean(localStorage.getItem("authToken")));
  const mobileMenuRef = useRef(null);

useEffect(() => {
    setActiveTab(location.pathname);
    setIsOpen(false)
  }, [location.pathname]);

  //Handle scroll effect
  useEffect(() => {
    const handleScroll = () =>  setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  //bounce cart icon on addition
useEffect(() => {
    if (cartCount > prevCartCountRef.current) {
      setCartBounce(true);
      const timer = setTimeout(() => setCartBounce(false), 1000);
      return () => clearTimeout(timer);
    }
    prevCartCountRef.current = cartCount;
  }, [cartCount]);

  useEffect(() => {
    setActivePath(location.pathname);
  }, [location.pathname]);

//listen for auth changes
  useEffect(() => {
    const handler = () => {
      setIsLoggedIn(Boolean(localStorage.getItem("authToken")));
    };

    window.addEventListener("authStateChanged", handler);
    return () => {
      window.removeEventListener("authStateChanged", handler);
    };
  }, []);

//close mobile menu on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && mobileMenuRef.current && 
        !mobileMenuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);



  //Define logout handler
  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userData");
    localStorage.clear();
    window.dispatchEvent(new Event("authStateChanged"));
    navigate("/");
  }

  return (
    <nav className={`${navbarStyles.nav} ${scrolled ? navbarStyles.scrolledNav : navbarStyles.unscrolledNav}`}>
      <div className={navbarStyles.borderGradient} />
      <div className={navbarStyles.particlesContainer}>

        <div
          className={`${navbarStyles.particle} w-24 h-24 bg-emerald-500/5 -top-12 left-1/4 ${navbarStyles.floatAnimation}`}
        />
        <div
          className={`${navbarStyles.particle} w-32 h-32 bg-green-500/5 -bottom-16 left-2/3 ${navbarStyles.floatSlowAnimation}`}
        />
        <div
          className={`${navbarStyles.particle} w-16 h-16 bg-teal-500/5 -top-8 left-3/4 ${navbarStyles.floatSlowerAnimation}`}
        />

      </div>
      {/* logo */}
      <div className={navbarStyles.container}>
        <div className={navbarStyles.innerContainer}>
          <Link to="/" className={navbarStyles.logoLink}>
            <img src={logo} alt="Webcart Logo"
              className={`${navbarStyles.logoImage} ${scrolled ? 'h-10 w-10' : 'h-10 w-10'}`}
            />
            <span className={navbarStyles.logoText}>Webcart</span>
          </Link>

          <div className={navbarStyles.desktopNav}>
            {navItems.map(item => (
              <Link
                key={item.name}
                to={item.path}
                className={`${navbarStyles.navItem} ${activePath === item.path ? navbarStyles.activeNavItem : navbarStyles.inactiveNavItem}`}>
                <div className="flex items-center">
                  <span className={`${navbarStyles.navIcon} ${activePath === item.path ? navbarStyles.activeNavIcon : navbarStyles.inactiveNavIcon}`}>
                    {item.icon}
                  </span>
                  <span>{item.name}</span>
                </div>
                <div className={`${navbarStyles.navIndicator} ${activePath === item.path ? navbarStyles.activeIndicator : navbarStyles.inactiveIndicator}`} />
              </Link>
            ))}
          </div>
          {/* mobile hamburger */}
          <div className={navbarStyles.iconsContainer}>
            {isLoggedIn ? (
              <button onClick={handleLogout}
                className={navbarStyles.loginLink}
                aria-label='Logout'>
                <FiUser className={navbarStyles.loginIcon} />
                <span className='ml-1 text-white'>Logout</span>
              </button>
            ) : (
              <Link to="/login" className={navbarStyles.loginLink} >
                <FiUser className={navbarStyles.loginIcon} />
                <span className='ml-1 text-white'>Login</span>
              </Link>
            )}

            <Link to="/cart" className={navbarStyles.cartLink} >
              <FaOpencart className={`${navbarStyles.cartIcon} ${cartBounce ? 'animate-bounce' : ''}`} />
              {cartCount > 0 && (
                <span className={navbarStyles.cartBadge}>
                  {cartCount}
                </span>
              )}
            </Link>

            <button onClick={() => setIsOpen(!isOpen)} className={navbarStyles.hamburgerButton} aria-label={isOpen ? 'Close menu' : 'Open menu'}>
              {isOpen ? (
                <FiX className="w-6 h-6 text-white" />
              ) : (
                <FiMenu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>
      </div>
      {/* mobile menu */}
      <div
        className={`${navbarStyles.mobileOverlay} ${isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={() => setIsOpen(false)}
      >
        <div
          className={`${navbarStyles.mobilePanel} ${isOpen ? 'translate-x-0' : '-translate-x-full'} fixed right-0 top-0 h-full w-3/4 bg-gray-900/95 backdrop-blur-lg shadow-lg transition-transform duration-300 ease-in-out`}
          onClick={(e) => e.stopPropagation()}
          ref={mobileMenuRef}
        >
          <div className={navbarStyles.mobileHeader}>
            <div className={navbarStyles.mobileLogo}>
              <img
                src={logo}
                alt="Webcart Logo"
                className={navbarStyles.mobileLogoImage}
              />
              <span className={navbarStyles.mobileLogoText}>Webcart</span>
            </div>
            <button onClick={() => setIsOpen(false)} className={navbarStyles.closeButton} aria-label="Close menu">
              <FiX className="w-6 h-6 text-white" />
            </button>
          </div>

          <div className={navbarStyles.mobileNavItems}>
            {navItems.map((item, idx) => (
              <Link
                key={item.name}
                to={item.path}
                className={navbarStyles.mobileItem}
                style={{
                  transitionDelay: isOpen ? `${idx * 100}ms` : '0ms',
                  opacity: isOpen ? 1 : 0,
                  transform: `translateX(${isOpen ? '0' : '20px'})`,
                }}
                onClick={() => setIsOpen(false)}
              >
                <span className={navbarStyles.mobileItemIcon}>{item.icon}</span>
                <span className={navbarStyles.mobileItemText}>{item.name}</span>
              </Link>
            ))}

    <div className={navbarStyles.mobileButtons}>
              {isLoggedIn ? (
                <button onClick={() => { handleLogout(); setIsOpen(false); }}
                  className={navbarStyles.mobileLogoutButton}>
                  Logout
                </button>
              ) : (
                <Link to="/login" className={navbarStyles.loginButton} onClick={() => setIsOpen(false)}>
                  Login
                  <FiUser className={navbarStyles.loginButtonIcon} />
                </Link>
              )}
            </div>

          </div>
        </div>
      </div>
 {/* Animation */}
              <style>
                {navbarStyles.customCSS}
              </style>




    </nav>
  );
}

export default Navbar