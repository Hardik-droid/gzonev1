import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {

  return (
    <nav className="navbar">

      <div className="nav-brand">
        {/* Placeholder Logo Circle */}
        <Link to="/" className="logo-icon">
          <span className="font-black text-lg italic pr-0.5 pt-0.5">G</span>
        </Link>
        {/* Text right of logo */}
        <Link to="/" className="logo-text">
          GzoneSphere
        </Link>
      </div>

      <div className="flex items-center gap-12">
        {/* Navigation Links - Centered or Right Aligned? 
            Image only shows Logo Left and Login Right. 
            However, we can't remove nav links without breaking UX. 
            I will keep them but style them very minimally to not distract from the "wide" feel.
        */}
        <div className="hidden md:flex gap-12">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/game" className="nav-link">Games</Link>
          <Link to="/blogpost" className="nav-link">Blogs</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          <Link to="/admin" className="nav-link">Admin</Link>
          <Link to="/inputblog" className="nav-link">Input Blog</Link>

        </div>


      </div>
    </nav>
  );
};

export default Navbar;