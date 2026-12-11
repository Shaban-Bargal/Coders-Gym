import { motion } from "framer-motion";

const Discount = () => (
  <div className="container my-14">
    <div className="bg-[#f9f9f9] py-14 md:py-24 flex justify-center items-center flex-col text-center space-y-8 lg:px-60 mx-3 md:mx-0">
      <div>
        <motion.h1
          initial={{ opacity: 0, x: 130 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="uppercase text-4xl font-bold lg:text-5xl"
        >
          Get 20% Discount On Your First Order, Are You Ready To Buy
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, x: 130 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-6"
        >
          We will make sure you get the right and the best quality products for
          your workout
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 130 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="flex gap-4 justify-center"
      >
        <button className="primary-btn">Learn More</button>
        <button className="primary-btn bg-white text-primary border-2 border-primary">
          Stay In Touch
        </button>
      </motion.div>
    </div>
  </div>
);

export default Discount;
