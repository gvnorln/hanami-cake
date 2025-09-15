"use client";

import { motion } from "framer-motion";

export default function ProductSection() {
  const produkList = [
    {
      id: 1,
      nama: "Kue Kering Premium",
      deskripsi: "Renyah, manis, dan cocok untuk camilan keluarga.",
      gambar: "https://picsum.photos/400/300?random=1",
    },
    {
      id: 2,
      nama: "Bolen Pisang",
      deskripsi: "Isi pisang lembut dengan kulit pastry yang gurih.",
      gambar: "https://picsum.photos/400/300?random=2",
    },
    {
      id: 3,
      nama: "Sago Drink",
      deskripsi: "Minuman segar dengan sago kenyal khas Hanami.",
      gambar: "https://picsum.photos/400/300?random=3",
    },
    {
      id: 4,
      nama: "Kue Sus",
      deskripsi: "Lembut dengan isian krim manis yang creamy.",
      gambar: "https://picsum.photos/400/300?random=4",
    },
  ];

  return (
    <section
      id="produk"
      className="relative py-12 md:py-16 bg-gradient-to-b from-pink-100 via-white to-pink-50"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-10"
        >
          Menu Andalan Kami
        </motion.h2>

        {/* Grid Produk */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {produkList.map((produk) => (
            <motion.div
              key={produk.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-md hover:shadow-xl 
                         overflow-hidden transform hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image */}
              <div className="w-full h-48 md:h-56 overflow-hidden rounded-t-3xl">
                <img
                  src={produk.gambar}
                  alt={produk.nama}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text */}
              <div className="p-5 text-center">
                <h3 className="text-lg md:text-xl font-semibold text-gray-800">
                  {produk.nama}
                </h3>
                <p className="mt-2 text-gray-600 text-sm md:text-base">
                  {produk.deskripsi}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
