'use client';
import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";
import useAuth from "../hooks/useAuth";
import LoadingSpinner from "./LoadingSpinner";

const Footer = () => {

    const {loading} = useAuth();

    if(loading) return <LoadingSpinner />;

  return (
    <footer className="relative bg-gray-600 text-white overflow-hidden">
      
      {/* Gradient Glow */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand */}
        <div className="space-y-4">
          <h2 className="text-2xl font-extrabold tracking-wide">
            Coding<span className="text-pink-500"> Champion</span>
          </h2>
          <p className="text-sm text-white/60 leading-relaxed">
            A modern marketplace connecting creators, chefs & customers
            through seamless digital experiences.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="mb-4 font-semibold tracking-wide">Company</h3>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link href="#" className="hover:text-pink-400 transition">About Us</Link></li>
            <li><Link href="#" className="hover:text-pink-400 transition">Careers</Link></li>
            <li><Link href="#" className="hover:text-pink-400 transition">Blog</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-semibold tracking-wide">Support</h3>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link href="#" className="hover:text-pink-400 transition">Help Center</Link></li>
            <li><Link href="#" className="hover:text-pink-400 transition">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-pink-400 transition">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="mb-4 font-semibold tracking-wide">Follow Us</h3>
          <div className="flex gap-4">
            {[
              { icon: <FaFacebookF />, link: "#" },
              { icon: <FaTwitter />, link: "#" },
              { icon: <FaLinkedinIn />, link: "#" },
              { icon: <FaGithub />, link: "#" },
            ].map((item, i) => (
              <Link
                key={i}
                href={item.link}
                className="p-3 rounded-xl bg-white/10 hover:bg-pink-500 hover:scale-110 transition-all duration-300"
              >
                {item.icon}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 py-6 text-center text-sm text-white/50">
        © {new Date().getFullYear()} ChefBazaar. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
