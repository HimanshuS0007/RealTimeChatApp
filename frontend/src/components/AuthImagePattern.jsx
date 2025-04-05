import { motion } from "framer-motion";

const AuthImagePattern = ({ title, subtitle }) => {
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.1,
      },
    },
  };

  const squareVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    show: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
    float: {
      y: [0, -4, 0],
      transition: {
        repeat: Infinity,
        duration: 2,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className="hidden lg:flex items-center justify-center bg-base-200 p-12 mt-6">
      <motion.div
        className="max-w-md text-center"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.div
          className="grid grid-cols-3 gap-3 mb-8"
          variants={containerVariants}
        >
          {[...Array(9)].map((_, i) => (
            <motion.div
              key={i}
              className="aspect-square rounded-2xl bg-primary/10"
              variants={squareVariants}
              animate="float"
              whileHover={{
                scale: 1.05,
                x: 3,
                y: -3,
                backgroundColor: "rgba(99, 102, 241, 0.2)", // Tailwind primary/20
                transition: {
                  type: "spring",
                  stiffness: 300,
                  damping: 15,
                },
              }}
            />
          ))}
        </motion.div>
        <motion.h2
          className="text-2xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {title}
        </motion.h2>
        <motion.p
          className="text-base-content/60"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          {subtitle}
        </motion.p>
      </motion.div>
    </div>
  );
};

export default AuthImagePattern;
