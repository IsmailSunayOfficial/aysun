import { useState } from "react";
import { motion } from "framer-motion";
import { Flower2, Hammer, Heart } from "lucide-react";

// Import the custom image and GIF
import aysunIsmailFlowers from "../assets/ismail-derya.png";
import sadManGif from "../assets/Sad Kid Crying GIF.gif";

export default function FunnyApology() {
  const [choice, setChoice] = useState(null);
  const [forgiveScale, setForgiveScale] = useState(1);

  const handleForgive = () => {
    setChoice("forgive");
    setForgiveScale(1); // Reset button scale
  };

  const handleHammer = () => {
    setChoice("hammer");
    setForgiveScale((prev) => prev + 0.2); // Increase button scale
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-tl from-pink-300 via-rose-100 to-purple-200 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="bg-white/85 backdrop-blur-2xl shadow-2xl rounded-3xl p-12 max-w-md text-center border border-rose-300 relative z-10"
      >
        <Heart className="w-16 h-16 text-rose-600 fill-rose-600 mx-auto mb-4" />
        <h1 className="text-4xl font-extrabold text-gray-900 mt-2 tracking-tight">
          Извинявай, Дерия ❤️
        </h1>
        <p className="text-gray-700 mt-3 text-lg font-medium">
          Моля те, реши какво да правим сега 😊✨
        </p>

        <div className="flex gap-6 justify-center mt-10">
          <motion.button
            animate={{ scale: forgiveScale }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            whileHover={{ scale: forgiveScale + 0.1, boxShadow: "0 8px 25px rgba(244, 114, 182, 0.5)" }}
            whileTap={{ scale: forgiveScale - 0.05 }}
            className="px-8 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-shadow"
            onClick={handleForgive}
          >
            Прощавам ти 🌸
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 8px 25px rgba(75, 85, 99, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gray-300 text-gray-900 font-semibold rounded-full shadow-md hover:shadow-lg transition-shadow"
            onClick={handleHammer}
          >
            Не ми пука 😈
          </motion.button>
        </div>

        {/* Forgiveness choice with custom image */}
        {choice === "forgive" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mt-12"
          >
            <motion.div className="flex justify-center items-center gap-6">
              <motion.img
                src={aysunIsmailFlowers}
                alt="Ismail giving flowers to Derya"
                className="w-60 h-auto object-contain"
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </motion.div>
            <p className="mt-6 text-xl font-semibold text-rose-700 leading-relaxed">
              Благодаря, че ми прости! 🌹<br />
              За най-красивата медицинска сестра – Дерия ✨
            </p>
          </motion.div>
        )}

        {/* Hammer choice with Lonely Man GIF */}
        {choice === "hammer" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mt-12"
          >
            <motion.div className="flex justify-center items-center">
              <motion.img
                src={sadManGif}
                alt="Lonely man in the rain"
                className="w-52 h-auto object-contain"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1, rotate: [0, -5, 5, 0] }}
                transition={{ duration: 1, ease: "easeOut", repeat: 2, delay: 0.5 }}
              />
            </motion.div>
            <p className="mt-6 text-xl font-semibold text-gray-800 leading-relaxed">
              Охх... заслужих го... 😔
            </p>
          </motion.div>
        )}
      </motion.div>

      {/* Enhanced Background with Particle Effects */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 bg-pink-400 rounded-full opacity-40"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.4, 0.8, 0.4],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 2,
          }}
        />
      ))}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-rose-200/30 to-purple-200/30 mix-blend-overlay filter blur-2xl opacity-50"
        animate={{ opacity: [0.5, 0.7, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}