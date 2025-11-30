// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';

// const Navbar = ({ cartItemCount }) => {
//   const [scrolled, setScrolled] = useState(false);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [searchOpen, setSearchOpen] = useState(false);
//   const navigate = useNavigate();
//   const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));

//   const onLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('isLoggedIn');
//     localStorage.removeItem('user_id');
//     localStorage.removeItem('token');
//     localStorage.removeItem('auth_token');
//     localStorage.removeItem('user');
//     localStorage.removeItem('token');

//     setIsLoggedIn(false);

//     // Redirect to home or login page
//     navigate('/login');
//   };
//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 50) {
//         setScrolled(true);
//       } else {
//         setScrolled(false);
//       }
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   // Fermer la recherche si le body est cliqué
//   useEffect(() => {
//     const handleOutsideClick = (e) => {
//       // Si on clique en dehors de la recherche
//       if (
//         searchOpen && 
//         !e.target.closest('.search-container') && 
//         !e.target.closest('.search-icon')
//       ) {
//         setSearchOpen(false);
//       }
//     };

//     document.body.addEventListener('click', handleOutsideClick);
//     return () => document.body.removeEventListener('click', handleOutsideClick);
//   }, [searchOpen]);


//   // Empêcher le défilement quand la recherche est ouverte
//   useEffect(() => {
//     if (searchOpen) {
//       document.body.style.overflow = 'hidden';
//     } else {
//       document.body.style.overflow = '';
//     }
    
//     return () => {
//       document.body.style.overflow = '';
//     };
//   }, [searchOpen]);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     // Logique de recherche
//     console.log('Searching for restaurants:', searchTerm);
    
//     // Rediriger vers la page de résultats de recherche si nécessaire
//     // navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    
//     // Fermer la recherche après soumission
//     setSearchOpen(false);
//   };

//   const toggleSearch = (e) => {
//     e.stopPropagation();
//     setSearchOpen(!searchOpen);
//     if (!searchOpen) {
//       // Reset search term when opening
//       setSearchTerm('');
//       // Focus après animation
//       setTimeout(() => {
//         document.querySelector('.search-input')?.focus();
//       }, 100);
//     }
//   };

//   return (
//     <>
//       <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
//         <div className="navbar-top">
//           {/* Logo */}
//           <Link to="/" className="logo">
//             <img src="/assets/images/logo3rm.png" alt="Restaurant Logo" />
//           </Link>

//           {/* Navigation Links - Visible on Desktop */}
//           <div className="nav-links">
//             <Link to="/" className="nav-link">Home</Link>
//             <Link to="/about" className="nav-link">About</Link>
//             <Link to="/contact" className="nav-link">Contact</Link>
//           </div>

//           {/* Auth Buttons, Search Icon, and Cart Icon */}
//           <div className="auth-buttons">
//             {isLoggedIn ? (
//               <>
//                 <Link to="/order-history" className="btn btn-secondary">Orders</Link>
//                 <button onClick={onLogout} className="btn btn-secondary">Logout</button>
//               </>
//             ) : (
//               <>
//                 <Link to="/login" className="btn btn-secondary">Login</Link>
//                 <Link to="/signup" className="btn btn-primary">Sign Up</Link>
//               </>
//             )}

//             {/* Search Icon */}
//             <div className="search-icon" onClick={toggleSearch}>
//               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <circle cx="11" cy="11" r="8"></circle>
//                 <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
//               </svg>
//             </div>

//             {/* Cart Icon */}
//             <Link to="/cart" className="cart-icon">
//               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <circle cx="9" cy="21" r="1"></circle>
//                 <circle cx="20" cy="21" r="1"></circle>
//                 <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
//               </svg>
//               {cartItemCount > 0 && <span className="cart-count">{cartItemCount}</span>}
//             </Link>
//           </div>
//         </div>
//       </nav>

//       {/* Search Overlay */}
//       <div className={`search-overlay ${searchOpen ? 'active' : ''}`}>
//         <button className="search-close" onClick={toggleSearch}>
//           <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//             <line x1="18" y1="6" x2="6" y2="18"></line>
//             <line x1="6" y1="6" x2="18" y2="18"></line>
//           </svg>
//         </button>
//         <form onSubmit={handleSearch} className="search-container">
//           <input
//             type="text"
//             className="search-input"
//             placeholder="Search for restaurants..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             autoFocus
//           />
//           <button type="submit" className="search-submit">
//             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//               <circle cx="11" cy="11" r="8"></circle>
//               <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
//             </svg>
//           </button>
//         </form>
//       </div>
//     </>
//   );
// };

// export default Navbar;


import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ cartItemCount, isLoggedIn, onLogout, onSearchChange }) => {
  const [scrolled, setScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        searchOpen &&
        !e.target.closest('.search-container') &&
        !e.target.closest('.search-icon')
      ) {
        setSearchOpen(false);
      }
    };

    document.body.addEventListener('click', handleOutsideClick);
    return () => document.body.removeEventListener('click', handleOutsideClick);
  }, [searchOpen]);

  useEffect(() => {
    document.body.style.overflow = searchOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [searchOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    onSearchChange(searchTerm.trim().toLowerCase());
    setSearchOpen(false);
  };

  const toggleSearch = (e) => {
    e.stopPropagation();
    setSearchOpen(!searchOpen);
    if (!searchOpen) {
      setSearchTerm('');
      setTimeout(() => {
        document.querySelector('.search-input')?.focus();
      }, 100);
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-top">
          <Link to="/" className="logo">
            <img src="/assets/images/logo3rm.png" alt="Restaurant Logo" />
          </Link>

          <div className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
          </div>

          <div className="auth-buttons">
            {isLoggedIn ? (
              <>
                <Link to="/order-history" className="btn btn-secondary">Orders</Link>
                <button onClick={onLogout} className="btn btn-secondary">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary">Login</Link>
                <Link to="/signup" className="btn btn-primary">Sign Up</Link>
              </>
            )}

            <div className="search-icon" onClick={toggleSearch}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>

            <Link to="/cart" className="cart-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              {cartItemCount > 0 && <span className="cart-count">{cartItemCount}</span>}
            </Link>
          </div>
        </div>
      </nav>

      <div className={`search-overlay ${searchOpen ? 'active' : ''}`}>
        <button className="search-close" onClick={toggleSearch}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        <form onSubmit={handleSearch} className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Search for restaurants..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            autoFocus
          />
          <button type="submit" className="search-submit">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </form>
      </div>
    </>
  );
};

export default Navbar;
