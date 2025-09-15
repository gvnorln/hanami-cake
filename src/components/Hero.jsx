"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center 
                 bg-gradient-to-b from-pink-50 via-white to-pink-100
                 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 80,
            damping: 20,
            duration: 1,
          }}
          className="text-4xl md:text-6xl font-extrabold text-gray-800 leading-tight"
        >
          Selamat Datang di <span className="text-pink-600">Hanami 🌸</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 70,
            damping: 18,
            delay: 0.3,
          }}
          className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto"
        >
          Nikmati berbagai pilihan{" "}
          <span className="font-semibold text-pink-600">
            kue kering, sus, bolen, dan sago drink{" "}
          </span>
          yang dibuat dengan bahan berkualitas dan cita rasa otentik. Temukan
          hidangan manis yang sempurna untuk menemani momen spesial Anda.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 90,
            damping: 15,
            delay: 0.6,
          }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* Belanja Sekarang */}
          <motion.a
            href="#produk"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-6 py-3 rounded-xl font-medium text-white
             bg-gradient-to-r from-pink-500 to-pink-600
             shadow-lg shadow-pink-300/50
             transition-all duration-300 ease-out
             hover:shadow-xl hover:shadow-pink-400/60
             hover:brightness-110
             will-change-transform"
          >
            Belanja Sekarang
          </motion.a>

          {/* Tentang Kami */}
          <motion.a
            href="#tentang"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-xl font-medium
                       border border-pink-600 text-pink-600
                       shadow-md transition-all duration-300 ease-out
                       hover:bg-pink-50 hover:shadow-lg hover:shadow-pink-200"
          >
            Tentang Kami
          </motion.a>
        </motion.div>
      </div>

      {/* Sakura Petals Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            y: [0, 60, 0],
            rotate: [0, 15, -15, 0],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 left-1/4 text-pink-300 text-4xl"
        >
          🌸
        </motion.div>
        <motion.div
          animate={{
            y: [0, 80, 0],
            rotate: [0, -10, 10, 0],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-1/3 text-pink-400 text-3xl"
        >
          🌸
        </motion.div>
      </div>
    </section>
  );
}
