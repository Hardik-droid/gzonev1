import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container-standard">

        <div className="flex flex-col lg:flex-row justify-between items-start gap-20 mb-32">

          {/* Column 1: Logo */}
          <div className="shrink-0">
            <div className="bg-brand-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg text-brand-black">
              <span className="font-black text-3xl italic pr-1 pt-1">G</span>
            </div>
          </div>

          {/* Column 2: Links (Two Sub-columns) */}
          <div className="flex gap-20 lg:gap-32">
            <div className="flex flex-col gap-4">
              <h4 className="footer-heading">PLATFORM</h4>
              <a href="#" className="footer-link">GAMES</a>
              <a href="#" className="footer-link">COMPETITIONS</a>
              <a href="#" className="footer-link">COMMUNITY</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="footer-heading">COMPANY</h4>
              <a href="#" className="footer-link">ABOUT</a>
              <a href="#" className="footer-link">CAREERS</a>
              <a href="#" className="footer-link">CONTACT</a>
            </div>
          </div>

          {/* Column 3: Newsletter */}
          <div className="max-w-md w-full space-y-8">
            <div className="space-y-4">
              <h3 className="text-heading-md font-black uppercase">BE THE FIRST</h3>
              <p className="text-[10px] font-jetmono uppercase tracking-widest text-text-muted leading-relaxed">
                Join our newsletter to get the latest updates, game releases, and competitive insights directly to your inbox.
              </p>
            </div>

            <div className="space-y-4">
              <input
                type="email"
                placeholder="ENTER EMAIL ADDRESS"
                className="input-field"
              />
              <button className="w-full btn btn-primary flex justify-between group">
                SUBSCRIBE
                <span className="group-hover:translate-x-1 transition-transform">↗</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-border-dark flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="footer-bottom-link">
            © 2026 GZONE SPHERE INC.
          </p>
          <div className="flex gap-8">
            <a href="#" className="footer-bottom-link">PRIVACY</a>
            <a href="#" className="footer-bottom-link">TERMS</a>
            <a href="#" className="footer-bottom-link">COOKIES</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;