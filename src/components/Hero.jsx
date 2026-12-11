import { motion } from "framer-motion";
import { FaPlay } from "react-icons/fa";
import dumbbell from "../assets/dumbbell.png";
import { fadeInLeft } from "../utils/variants";

const Hero = () => (
  <section className="overflow-hidden">
    <div className="container grid grid-cols-1 md:grid-cols-2 min-h-[580px] relative">
      <div className="flex flex-col justify-center py-14 md:py-0">
        <div className="text-center md:text-left">
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, x: -100 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 1, delay: 0.6 },
              },
            }}
            className="text-5xl lg:text-6xl font-bold leading-normal xl:leading-relaxed mb-2 font-playfair min-w-1"
          >
            Gym Gives you the Perfect <span className="text-primary">Health</span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeInLeft(1.2)}
            className="text-gray-600 xl:max-w-[500px] font-serif px-3 mt-5"
          >
            Strength, cardio and coached classes under one roof. Train at your
            own pace with plans for every level, and coaches on the floor who
            check your form.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInLeft(1.5)}
            className="flex justify-center gap-8 md:justify-start mt-6 font-playfair"
          >
            <button className="primary-btn flex justify-center gap-2 items-center">
              Order Now
            </button>
            <button className="flex justify-center items-center gap-2">
              <FaPlay /> Watch Now
            </button>
          </motion.div>
        </div>
      </div>

      <div className="flex justify-center items-center drop-shadow">
        <motion.img
          initial={{ opacity: 0, rotate: 100, x: 200 }}
          animate={{
            opacity: 1,
            x: 0,
            rotate: 0,
            transition: { duration: 1 },
          }}
          src={dumbbell}
          alt="image"
        />
      </div>
    </div>
  </section>
);

export default Hero;
