import React, { useEffect, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import NavButton from './NavButton';
import SearchBar from './SearchBar';
import IconButton from './IconButton';
import { CartContext } from './CartContext';
import { useAuth } from './AuthContext';

const Header = ({ searchQuery, setSearchQuery }) => {
  const { cart } = useContext(CartContext);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const { refetchCart } = useContext(CartContext);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      refetchCart();
    }
  }, [location.pathname, refetchCart, user]);

  const isHome = location.pathname === '/';
  const isCart = location.pathname === '/cart';
  const isAddProduct = location.pathname === '/add-product';
  
  const profileMatch = location.pathname.match(/^\/profile\/(\d+)$/);
  const profileId = profileMatch ? parseInt(profileMatch[1]) : null;
  const isProfile = user && profileId === user.id;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header>
      <div className="container">
        <div className="header-content">
          <div className="header-left">
            <div className="logo">🍷 SpiritShop</div>
            <nav>
              <NavButton 
                to="/"
                className={`primary ${isHome ? 'active' : ''}`}
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                    <polyline points="9 22 9 12 15 12 15 22"/>
                  </svg>
                }
              >
                Home
              </NavButton>
              {user && (
                <NavButton 
                  to="/add-product"
                  className={`secondary ${isAddProduct ? 'active' : ''}`}
                  icon={
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="5" x2="12" y2="19"></line>
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                  }
                >
                  Add Product
                </NavButton>
              )}
            </nav>
          </div>
          
          {isHome && (
            <SearchBar 
              value={searchQuery} 
              onChange={(e) => setSearchQuery(e.target.value)} 
            />
          )}
          
          <div className="header-right">
            {user && (
              <div className="icon-button-wrapper">
                <IconButton
                  to="/cart"
                  className={isCart ? 'active' : ''}
                  icon={
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="8" cy="21" r="1"/>
                      <circle cx="19" cy="21" r="1"/>
                      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
                    </svg>
                  }
                />
                {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
              </div>
            )}
            {user && (
              <IconButton
                to={`/profile/${user.id}`}
                className={isProfile ? 'active' : ''}
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                }
              />
            )}
            {user ? (
              <IconButton
                onClick={handleLogout}
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                    <polyline points="16 17 21 12 16 7"/>
                    <line x1="21" y1="12" x2="9" y2="12"/>
                  </svg>
                }
              />
            ) : (
              <IconButton
                to="/auth"
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                    <polyline points="16 17 21 12 16 7"/>
                    <line x1="21" y1="12" x2="9" y2="12"/>
                  </svg>
                }
              />
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
