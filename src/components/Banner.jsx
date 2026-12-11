import { motion } from "framer-motion";

const Banner = ({ bannerInfo }) => (
  <>
    <div className="container mb-20 md:mb-24 ">
      <div className="grid grid-1 md:grid-cols-2 py-14 bg-[#f9f9f9] rounded-lg shadow-lg m-4 px-[6px] md:m-0 md:px-0">
        <div className="flex justify-center ">
          <motion.img
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-[300px] md:w-[400px] lg:w-[600px]"
            src={bannerInfo.image}
            alt=""
          />
        </div>

        <div className="flex flex-col justify-center text-center md:text-left space-y-4 max-w-[500px] ">
          <motion.p
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-2xl lg:text-4xl font-bold capitalize font-playfair"
          >
            {bannerInfo.title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {bannerInfo.subtitle}
          </motion.p>

          <motion.div className="flex justify-center md:justify-start">
            <motion.button
              initial={{ opacity: 0, x: 130 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="primary-btn"
            >
              {bannerInfo.link}
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  </>
);

export default Banner;
