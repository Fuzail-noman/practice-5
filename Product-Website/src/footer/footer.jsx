import { motion } from "framer-motion";
import logo from "../assets/logo7.png";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-[#08101F] border-t border-yellow-700/20 text-white px-8 md:px-16 py-14"
    >
      <div className="grid md:grid-cols-4 gap-10">

        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <img
            src={logo}
            alt="Lumora Living"
            className="w-40 mb-5"
          />

          <p className="text-gray-300 leading-7 text-sm">
            Elevating modern lifestyles with luxury interiors,
            timeless elegance, and premium living experiences.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <h3 className="text-yellow-400 text-lg mb-5 tracking-wider">
            QUICK LINKS
          </h3>

          <ul className="space-y-3 text-gray-300 text-sm">

            <motion.li
              whileHover={{ x: 6, color: "#facc15" }}
              className="transition cursor-pointer"
            >
              <a href="/">Home</a>
            </motion.li>

            <motion.li
              whileHover={{ x: 6, color: "#facc15" }}
              className="transition cursor-pointer"
            >
              <a href="/about">About</a>
            </motion.li>

            <motion.li
              whileHover={{ x: 6, color: "#facc15" }}
              className="transition cursor-pointer"
            >
              <a href="/collection">Collection</a>
            </motion.li>

            <motion.li
              whileHover={{ x: 6, color: "#facc15" }}
              className="transition cursor-pointer"
            >
              <a href="/offer">Offer</a>
            </motion.li>

          </ul>
        </motion.div>

        {/* Services */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h3 className="text-yellow-400 text-lg mb-5 tracking-wider">
            SERVICES
          </h3>

          <ul className="space-y-3 text-gray-300 text-sm">
            {[
              "Luxury Furniture",
              "Interior Design",
              "Home Decor",
              "Custom Living Spaces",
            ].map((item, i) => (
              <motion.li
                key={i}
                whileHover={{ x: 6, color: "#facc15" }}
                className="transition"
              >
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-yellow-400 text-lg mb-5 tracking-wider">
            CONTACT
          </h3>

          <div className="space-y-3 text-gray-300 text-sm">
            <motion.p whileHover={{ color: "#facc15" }}>
              Karachi, Pakistan
            </motion.p>

            <motion.p whileHover={{ color: "#facc15" }}>
              <a href="mailto:lumoraliving21@gmail.com">
                lumoraliving21@gmail.com
              </a>
            </motion.p>

            <motion.p whileHover={{ color: "#facc15" }}>
              <a href="tel:+923102048406">
                +92 310 2048406
              </a>
            </motion.p>
          </div>
        </motion.div>
      </div>

      {/* Bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="border-t border-yellow-700/20 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400"
      >
        <p>© 2026 Lumora Living. All Rights Reserved.</p>

        <div className="flex gap-5 mt-4 md:mt-0">

          {/* Instagram */}
          <motion.a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, color: "#facc15" }}
            className="cursor-pointer transition"
          >
            Instagram
          </motion.a>

          {/* YouTube */}
          <motion.a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, color: "#facc15" }}
            className="cursor-pointer transition"
          >
            YouTube
          </motion.a>

          {/* Facebook */}
          <motion.a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, color: "#facc15" }}
            className="cursor-pointer transition"
          >
            Facebook
          </motion.a>

        </div>
      </motion.div>
    </motion.footer>
  );
}