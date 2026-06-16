import Footer from "../footer/footer";
import Navbar from "../Navbar/navbar";
import { motion } from "framer-motion";
import logo1 from "../assets/logo4.png";
import logo2 from "../assets/logo8.png";

export default function About() {
  return (
    <>
      <div className="min-h-screen bg-[#06142E] text-white overflow-hidden">
        <Navbar />

        <div className="bg-[#051025] text-white min-h-screen">

          {/* Hero Section */}
          <section className="relative h-[75vh] flex items-center justify-center text-center px-6 overflow-hidden">

            {/* Background Image */}
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1600&auto=format&fit=crop"
              alt="Cleaning Products"
              className="absolute inset-0 w-full h-full object-cover opacity-30"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60"></div>

            <div className="relative z-10">
              <motion.h1
                initial={{ opacity: 0, y: -40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-7xl font-bold text-yellow-400"
              >
                About Our Store
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="mt-6 text-gray-300 max-w-2xl mx-auto text-lg"
              >
                Smart everyday products designed to make your
                life easier, cleaner, and more comfortable.
              </motion.p>
            </div>
          </section>

          {/* Our Story */}
          <section className="px-8 md:px-20 py-20 grid md:grid-cols-2 gap-14 items-center">

            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <img
                src={logo1}
                alt="Cleaning Products"
                className="rounded-3xl shadow-2xl w-130 h-130"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-yellow-400 mb-6">
                Our Story
              </h2>

              <p className="text-gray-300 leading-8 text-lg">
                We started with one mission — bringing useful,
                affordable, and smart home products into everyday life.
                From mini cleaning tools to daily-use accessories,
                our goal is to make your routine simpler and better.
              </p>
            </motion.div>

          </section>

          {/* What We Offer */}
          <section className="px-8 md:px-20 py-20">

            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-4xl font-bold text-center text-yellow-400 mb-16"
            >
              What We Offer
            </motion.h2>

            <div className="grid md:grid-cols-4 gap-8">

              {[
                "Cleaning Accessories",
                "Mini Utility Products",
                "Home Essentials",
                "Daily Use Gadgets",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0px 0px 25px rgba(250,204,21,0.4)",
                  }}
                  className="bg-[#0b1d3a] p-8 rounded-3xl border border-yellow-700/20 text-center"
                >
                  <h3 className="text-xl font-semibold text-yellow-300 mb-4">
                    {item}
                  </h3>

                  <p className="text-gray-400 text-sm leading-7">
                    High-quality smart products made for modern
                    homes and everyday convenience.
                  </p>
                </motion.div>
              ))}

            </div>
          </section>

          {/* Why Choose Us */}
          <section className="px-8 md:px-20 py-20 grid md:grid-cols-2 gap-14 items-center">

            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-yellow-400 mb-8">
                Why Choose Us
              </h2>

              <div className="space-y-6">

                {[
                  "Affordable Premium Products",
                  "Modern Smart Designs",
                  "Trusted Quality",
                  "Fast & Reliable Service",
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ x: 10 }}
                    className="bg-[#0b1d3a] border border-yellow-700/20 p-5 rounded-2xl"
                  >
                    {item}
                  </motion.div>
                ))}

              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <img
                src={logo2}
                alt="Modern Home"
                className="rounded-3xl shadow-2xl w-150 h-140 "
              />
            </motion.div>

          </section>

          {/* Stats */}
          <section className="px-8 md:px-20 py-20">

            <div className="grid md:grid-cols-2 gap-8 text-center">

              {[
                "150+ Trending Products",
                "24/7 Customer Support",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="bg-[#0b1d3a] p-10 rounded-3xl border border-yellow-700/20"
                >
                  <h3 className="text-3xl font-bold text-yellow-400">
                    {item}
                  </h3>
                </motion.div>
              ))}

            </div>
          </section>

          {/* CTA */}
          <section className="px-8 md:px-20 py-24 text-center">

            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-5xl font-bold text-yellow-400 mb-8"
            >
              Upgrade Your Everyday Life
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg"
            >
              Explore smart products designed for comfort,
              cleanliness, and convenience.
            </motion.p>

            <motion.a
              href="/collection"
              whileHover={{
                scale: 1.08,
                boxShadow: "0px 0px 25px rgba(250,204,21,0.5)",
              }}
              className="inline-block bg-yellow-400 text-black px-10 py-4 rounded-full font-semibold"
            >
              Explore Collection
            </motion.a>
          </section>

        </div>
      </div>

      <Footer />
    </>
  );
}