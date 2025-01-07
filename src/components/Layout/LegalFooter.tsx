import React from 'react';
import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const navigationLinks = {
  Company: [
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" }
  ],
  Legal: [
    { label: "Terms", href: "#terms" },
    { label: "Privacy", href: "#privacy" }
  ],
  Support: [
    { label: "Help Center", href: "#help" },
    { label: "Contact", href: "#contact" }
  ]
};

export function LegalFooter() {
  return (
    <footer className="bg-background/80 backdrop-blur-sm border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
          {/* Logo Column */}
          <div className="flex justify-center md:justify-start">
            <Link to="/" className="inline-block">
              <img 
                src="/galateo-logo.png" 
                alt="Galateo" 
                className="h-40 w-auto"
              />
            </Link>
          </div>

          {/* Navigation Links - Using Grid for Even Distribution */}
          <div className="col-span-3 grid grid-cols-3 gap-8">
            {Object.entries(navigationLinks).map(([category, links]) => (
              <div key={category} className="flex flex-col items-center md:items-start">
                <h3 className="text-sm font-medium text-white/80 mb-4">{category}</h3>
                <ul className="space-y-3 text-center md:text-left">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="text-sm text-white/60 hover:text-gold-light transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-8 pt-8 border-t border-white/5">
          <p className="text-sm text-white/40 mb-4 md:mb-0">
            © 2024 Galateo. All rights reserved.
          </p>

          <a
            href="mailto:supporto@galateoapp.com"
            className="flex items-center gap-2 text-sm text-white/60 hover:text-gold-light transition-colors"
          >
            <Mail className="w-4 h-4" />
            supporto@galateoapp.com
          </a>
        </div>
      </div>
    </footer>
  );
}