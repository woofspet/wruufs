import React from "react";
import { FaInstagram, FaEnvelope as FaMail ,FaWhatsapp} from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Footer.css";


const socialLinks = [
  {
    icon: <FaInstagram />,
    href: "https://instagram.com/wruufs.india",
    label: "Instagram",
  },
  { icon: <FaMail />, href: "mailto:contact@wruufs.com", label: "Email" },
  { icon: <FaWhatsapp />, href: "/", label: "Whatsapp" },
];

const productLinks = [
  { name: "Our Products", href: "/products" },
  { name: "Pet Parenting", href: "/tips" },
  { name: "Contact Us", href: "/contact" },
];

// const parentingLinks = [
//   { name: "Contact Us", href: "/contact" },
// ];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Newsletter */}
        <div className="footer-newsletter">
          <h2>Subscribe to our Newsletter Today!</h2>
          <form>
            <input type="email" placeholder="Enter Your Email" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>

        {/* About Us */}
        <div className="footer-about">
          <h3>About Us</h3>
          <p>
            Wruufs is committed to providing high-quality products and
            nutritious food for pets worldwide. It started with the idea of
            delivering the best for our furry friends…
            <Link to="/about">Read More</Link>
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <div>
            <h3>Quick Links</h3>
            <ul>
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.href}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          {/* <div>
            <h3>Pet Parenting</h3>
            <ul>
              {parentingLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.href}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div> */}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} All Rights Reserved.{" "}
          <Link to="/terms-of-use">Terms Of Use</Link> and{" "}
          <Link to="/privacy-policy">Privacy Policy</Link>
        </p>

        <div className="footer-social">
          {socialLinks.map(({ icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
            >
              {icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
