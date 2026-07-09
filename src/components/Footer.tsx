import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

const footerLinks = {
  Shop: ['All Products', 'Bestsellers', 'New Arrivals', 'Gift Sets', 'Sale'],
  Learn: ['Skin Quiz', 'Blog', 'Ingredients Guide', 'Skincare Tips', 'FAQ'],
  Connect: ['About Us', 'Our Story', 'Sustainability', 'Press', 'Careers'],
  Support: ['Contact Us', 'Shipping & Returns', 'Track Order', 'Size Guide', 'Help Center'],
};

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Youtube, href: '#', label: 'Youtube' },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-background/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <span className="font-serif text-2xl font-semibold text-background tracking-tight">
              Lumière
            </span>
            <p className="mt-4 text-sm leading-relaxed text-background/60 max-w-xs">
              Luxurious skincare crafted with clean, powerful ingredients for your most radiant skin.
            </p>
            {/* Social */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-smooth"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-medium text-background text-sm font-semibold mb-4">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-background/60 hover:text-primary transition-smooth"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-14 pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-background/50">
            © 2024 Lumière Beauty. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-background/50 hover:text-background/80 transition-smooth">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-background/50 hover:text-background/80 transition-smooth">
              Terms of Service
            </a>
            <a href="#" className="text-xs text-background/50 hover:text-background/80 transition-smooth">
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
