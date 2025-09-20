import React, { useEffect, useState, useRef } from "react";
import "./About.css";
import { motion } from "framer-motion";
import { FaLeaf, FaHeartbeat, FaDog } from "react-icons/fa";

const features = [
  {
    icon: <FaLeaf size={32} />,
    title: "Natural Ingredients",
    description:
      "We use only the finest natural ingredients to ensure your pet's health.",
  },
  {
    icon: <FaHeartbeat size={32} />,
    title: "Vet Approved",
    description:
      "Our products are formulated and approved by leading veterinarians.",
  },
  {
    icon: <FaDog size={32} />,
    title: "Tailored Nutrition",
    description:
      "Customized meals to meet the unique dietary needs of your pet.",
  },
];

interface Slide {
  heading: string;
  text: string;
  image: string;
  bgClass: string;
}

const slides: Slide[] = [
  {
    heading: "Wruufs Pet Food: A Tail of Passion, Purpose, and Paws",
    text: "In a small home with a big heart, Wruufs Pet Food was born—not in a factory or boardroom, but beside a playful dog named Stuffy and a founder who believed our pets deserve the same care as family.",
    image: "/products/wruufs_p1_bg.png", //"/products/wruufs_p1.png",
    bgClass: "bg-blue-slide",
  },
  {
    heading: "The Story Behind the Bowl",
    text: "It all began when Vaibhav, the founder of Wruufs, lost Stuffy. She was like family, and he never compromised on her nutrition. After deep research and consulting with veterinarians and nutritionists, Wruufs was born—because no pet should lack proper nutrition.",
    image: "/products/wruufs_p2_bg.png", //"/products/product_img_2.png",     //
    bgClass: "bg-pink-slide",
  },
  {
    heading: "The Wruufs Promise",
    text: "At Wruufs, we believe pets are family. That’s why we craft every meal with real, wholesome ingredients to keep your furry friend healthy, happy, and full of life.",
    image: "/products/wruufs_p3_bg.png", //"/products/product_img_2.png",     //
    bgClass: "bg-purple-slide",
  },
];

const About: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => setCurrent(index);
  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);

  return (
    <>
      {/* ---------- Top Banner ---------- */}
      <section className="about-banner">
        <img
          src="/banner/banner_dogs.jpeg" // <- replace with your banner image
          alt="About Wruufs Banner"
          className="about-banner-image"
        />
        <motion.div
          className="about-banner-overlay"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="about-banner-heading">About Wruufs</h1>
        </motion.div>
      </section>
      {/* ---------- Intro Section ---------- */}
      <section className="about-intro-section">
        <div className="about-intro-content">
          <h2>Who We Are</h2>
          <p>
            We're dedicated to providing premium, nutritious food for dogs of
            all ages and sizes. Our mission is to keep your furry friends
            healthy, happy, and full of energy through carefully crafted recipes
            made with love.
          </p>
        </div>
      </section>

      {/* ---------- Our Story Section ---------- */}
      <section className="our-story-section">
        <div className="our-story-wrapper">
          <div className="our-story-text">
            <h2>Our Story</h2>
            <p>
              At Wruufs, we believe pets aren’t just animals — they’re family.
              Every wagging tail, every playful bark, and every gentle nuzzle
              deserves to be nourished with the same love and care we give to
              our own loved ones. That’s why we create food made with real,
              wholesome ingredients, ensuring every meal is not just nutrition,
              but a gesture of love. Because when your pet is healthy, happy,
              and thriving, your family feels complete.
            </p>
          </div>
          <div className="our-story-image">
            <img src="/products/wruufs_bowl.png" alt="Dog" />
          </div>
        </div>
      </section>

      {/* ---------- Wruufs Promise Section ---------- */}
      <section className="wruufs-promise-section">
        <div className="wruufs-promise-wrapper">
          <h2>Wruufs Promise</h2>
          <p>
            Every bowl of Wruufs is crafted with real, wholesome ingredients you
            can trust — starting with farm-fresh chicken, nutrient-rich grains,
            and garden vegetables like carrots, peas, and spinach. Packed with
            essential vitamins, minerals, and natural flavors, each bite
            supports your dog’s health, energy, and happiness without any
            artificial colors or preservatives.
          </p>
        </div>
      </section>

      {/* ---------- Our Values Section ---------- */}
      <section className="our-values-section">
        <div className="our-values-wrapper">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🌟</div>
              <h3>Quality First</h3>
              <p>
                We never compromise on quality. Every ingredient is carefully
                selected and every batch is tested to ensure it meets our
                rigorous standards.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌿</div>
              <h3>Natural Nutrition</h3>
              <p>
                We believe in the power of natural ingredients. Our recipes are
                free from artificial preservatives, colors, and flavors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Hero Slider Section ---------- */}
      <section
        id="about"
        className={`about-section ${slides[current].bgClass}`}
      >
        <div
          ref={sliderRef}
          className="about-slider-wrapper"
          style={{
            width: `${slides.length * 100}%`,
            transform: `translateX(-${current * 100}%)`,
          }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="about-slide">
              <div className="about-image-wrapper">
                <img
                  src={slide.image}
                  alt="About slide"
                  className="about-slide-image"
                />
              </div>
              <div className="about-slide-text">
                <h2 className="about-slide-heading">{slide.heading}</h2>
                <p className="about-slide-paragraph">{slide.text}</p>
              </div>
            </div>
          ))}
        </div>

        <button onClick={prevSlide} className="about-arrow about-arrow-left">
          &#8592;
        </button>
        <button onClick={nextSlide} className="about-arrow about-arrow-right">
          &#8594;
        </button>

        <div className="about-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`about-dot ${current === index ? "active" : ""}`}
            />
          ))}
        </div>
      </section>

      {/* ---------- Features Section ---------- */}
      <section className="features-section">
        <div className="features-wrapper">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="features-heading"
          >
            <h2>Why Choose Wruufs?</h2>
            <p>
              We're committed to providing the best nutrition for your beloved
              pets
            </p>
          </motion.div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                whileHover={{ y: -10 }}
                className="feature-card"
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
