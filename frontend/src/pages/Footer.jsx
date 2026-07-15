import { NavLink } from "react-router-dom";
import {
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubscribe = async () => {
    if (!email) {
      setMessage("⚠️ Please enter your email");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage("⚠️ Invalid email format");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const res = await fetch(`${API_URL}/api/v1/subscribe`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) throw new Error("Request failed");

      const data = await res.json();

      if (data.success) {
        setMessage("✅ Subscribed successfully!");
        setEmail("");
      } else {
        setMessage(data.message || "Something went wrong");
      }
    } catch (err) {
      setMessage("❌ Server error");
    } finally {
      setLoading(false);
    }
  };

  const footerLinks = [
    {
      title: "Shop",
      links: [
        { name: "All Products", path: "/all-product-list" },
        { name: "Facial Kits", path: "/category/facial-kits" },
        { name: "Homecare", path: "/category/homecare" },
        { name: "Haircare", path: "/category/haircare" },
        { name: "Best Sellers", path: "/best-sellers" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Shipping Policy", path: "/shipping-policies" },
        { name: "Return & Exchanges", path: "/return-exchange" },
        { name: "Track Order", path: "/track-order" },
        { name: "FAQs", path: "/faqs" },
        { name: "Contact Us", path: "/contact-us" },
      ],
    },
    {
      title: "Philosophy",
      links: [
        { name: "Our Story", path: "/our-story" },
        { name: "Science & Ingredients", path: "/science" },
        { name: "Sustainability", path: "/sustainability" },
        { name: "Clinical Studies", path: "/studies" },
        { name: "Journal", path: "/journal" },
      ],
    },
  ];

  return (
    <footer
      className="pt-20 pb-10"
      style={{
        backgroundColor: "var(--color-primary)",
        color: "var(--color-lightGray)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* MAIN SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* BRAND + NEWSLETTER */}
          <div className="flex flex-col gap-6">
            <h2 className="font-serif text-3xl tracking-tight text-white">
              PELLISCO<span className="font-light italic">.</span>
            </h2>

            <p className="font-poppins text-xs leading-relaxed opacity-80 max-w-xs">
              Subscribe to receive updates, exclusive deals, and more.
            </p>

            <div className="relative max-w-xs">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                disabled={loading}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                className="w-full bg-transparent border-b py-2 pr-10 text-sm font-poppins focus:outline-none disabled:opacity-50"
              />

              <button
                onClick={handleSubscribe}
                disabled={loading}
                className="absolute right-0 top-1/2 -translate-y-1/2 transition-all duration-300 hover:translate-x-1 hover:scale-110 disabled:opacity-50"
              >
                <ArrowRight size={18} />
              </button>
            </div>

            {message && (
              <p className="text-xs mt-2 opacity-80">{message}</p>
            )}
          </div>

          {/* LINK SECTIONS */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-poppins text-[14px] font-bold uppercase tracking-[0.2em] mb-6 text-white opacity-50">
                {section.title}
              </h4>

              <ul className="flex flex-col gap-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <NavLink
                      to={link.path}
                      className={({ isActive }) =>
                        `relative font-poppins text-sm transition-all duration-300 group w-fit block ${
                          isActive
                            ? "opacity-100 text-secondary"
                            : "opacity-80 hover:opacity-100 text-white"
                        }`
                      }
                    >
                      {link.name}
                      <span className="absolute left-0 bottom-0.5 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* DIVIDER */}
        <div
          className="h-px w-full mb-8 opacity-20"
          style={{ backgroundColor: "var(--color-mutedGreen)" }}
        />

        {/* BOTTOM */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-6">
            {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="transition-transform duration-300 hover:-translate-y-1 hover:text-white opacity-70 hover:opacity-100 text-white"
              >
                <Icon size={20} strokeWidth={1.5} />
              </a>
            ))}
          </div>

          <div className="flex flex-col items-center md:items-end gap-1 font-poppins text-[10px] tracking-widest uppercase opacity-60 text-white">
            <p>© {currentYear} Pellisco Skincare. All Rights Reserved.</p>
            <p>
              Designed by{" "}
              <span className="text-white font-semibold uppercase">
                KaMaN PaNaG
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
