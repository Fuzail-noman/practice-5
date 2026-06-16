import { motion } from "framer-motion";

import Footer from "../footer/footer";
import HeroTitle from "../Dynamic writing/hero";
import Navbar from "../Navbar/navbar";

export default function LumoraLivingUI() {
  return (
    <div className="min-h-screen bg-[#06142E] text-white overflow-hidden">
 <Navbar/>
      {/* HERO SECTION */}
      <section className="relative px-6 md:px-16 py-20 md:py-28 flex flex-col-reverse lg:flex-row items-center justify-between gap-16">
        
        {/* Left Content */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="max-w-2xl z-10 text-center lg:text-left"
        >
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="text-yellow-400 tracking-[0.5em] text-sm mb-5"
          >
            ELEVATE YOUR EVERYDAY
          </motion.p>

          <HeroTitle />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-8 text-gray-300 leading-8 text-lg max-w-xl mx-auto lg:mx-0"
          >
            Discover elegant interiors, premium furniture, and timeless designs crafted to bring sophistication and comfort into your modern lifestyle.
          </motion.p>

        </motion.div>
 {/* Right Card */}
        <motion.div
          initial={{ x: 120, opacity: 0, rotate: 10 }}
          animate={{ x: 0, opacity: 1, rotate: 0 }}
          transition={{ duration: 1 }}
          whileHover={{ y: -10 }}
          className="relative"
        >
          {/* Glow */}
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute inset-0 bg-yellow-500/20 blur-3xl rounded-full"
          ></motion.div>

          <div className="relative w-[300px] sm:w-[340px] md:w-[420px] rounded-[40px] border border-yellow-600/30 bg-white/5 backdrop-blur-xl p-8 shadow-[0_0_50px_rgba(255,215,0,0.2)]">
            <div className="rounded-[30px] bg-gradient-to-br from-[#0D1B3D] to-[#08101F] p-10 border border-yellow-500/20">
              
              <motion.h2
                animate={{
                  letterSpacing: ["0.2em", "0.3em", "0.2em"],
                }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="text-center text-3xl md:text-5xl font-serif text-white"
              >
                LUMORA
              </motion.h2>

              <p className="text-center mt-4 text-yellow-400 tracking-[0.7em] text-lg">
                LIVING
              </p>

              <div className="flex items-center justify-center gap-4 mt-8">
                <motion.div
                  animate={{ width: ["40px", "70px", "40px"] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="h-[1px] bg-yellow-500"
                ></motion.div>

                <p className="text-sm tracking-[0.2em] md:tracking-[0.4em] text-gray-300 text-center">
                  ELEVATE YOUR EVERYDAY
                </p>

                <motion.div
                  animate={{ width: ["40px", "70px", "40px"] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="h-[1px] bg-yellow-500"
                ></motion.div>
              </div>
            </div>
          </div>
        </motion.div>

      </section>

      {/* BOTTOM CARDS */}
      <section className="px-6 md:px-16 pb-20">
        <div className="grid md:grid-cols-4 gap-8">
          {[
            {
              title: "Premium Quality",
              desc: "Handcrafted furniture and interiors designed with unmatched attention to detail.",
            },
            {
              title: "Fast Delivery",
              desc: "Your order will arrive at your home within 2–3 weeks anywhere in Pakistan.",
            },
            {
              title: "Online Price",
              desc: "Affordable online pricing available all across Pakistan.",
            },
            {
              title: "Delivery Time",
              desc: "We ensure safe delivery within 2–3 weeks at your doorstep.",
            },
          ].map((card, index) => (
            <motion.div
              key={index}
              initial={{ y: 80, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              whileHover={{
                y: -10,
                boxShadow: "0px 0px 30px rgba(255,215,0,0.25)",
              }}
              className="rounded-3xl bg-white/5 border border-yellow-600/20 p-8 backdrop-blur-lg"
            >
              <h3 className="text-2xl font-serif text-yellow-400 mb-4">
                {card.title}
              </h3>
              <p className="text-gray-300 leading-7">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}