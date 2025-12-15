// images
import Product1 from "../assets/img-2.png";
import Product2 from "../assets/img-3.png";
import Product3 from "../assets/img-4.png";
import Product4 from "../assets/img-5.png";
import Product5 from "../assets/img-6.png";
import Product6 from "../assets/img-7.png";
import Product7 from "../assets/img-8.jpg";
import Product8 from "../assets/img-9.webp";
import AboutImg from "../assets/img-10.png";

import { motion } from "framer-motion";

type ProductState = {
  img: string;
  desc: string;
};

const Section = () => {
  const products: ProductState[] = [
    { img: Product8, desc: "aluminum roof window" },
    { img: Product7, desc: "skylight aluminum doors and windows" },
    { img: Product6, desc: "Aluminum folding window" },
    {
      img: Product5,
      desc: "100mm high performance commercial sliding window",
    },
    {
      img: Product4,
      desc: "100mm high performance commercial sliding window",
    },
    { img: Product3, desc: "aluminum Bi-Fold window" },
    { img: Product2, desc: "aluminum doors and windows australian style" },
    { img: Product1, desc: "commercial awning plus fixed window" },
  ];

  return (
    <div className="py-10 px-5">
      <motion.h1
        initial={{ x: -50, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          type: "spring",
          duration: 0.5,
          stiffness: 100,
          damping: 12,
        }}
        className="text-5xl text-center tracking-wider my-10"
      >
        Hot Products
      </motion.h1>

      <div className="grid max-sm:grid-cols-1 grid-cols-4 grid-rows-2 max-sm:gap-5 gap-10 justify-between">
        {products.map((item, i) => (
          <div className="max-sm:h-75" key={i}>
            <motion.img
              initial={{ scale: 0, rotate: 360 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                type: "spring",
                duration: 0.3,
                stiffness: 100,
                damping: 12,
              }}
              src={item.img}
              alt="windows image"
              className="rounded-sm max-sm:w-full max-sm:h-[70%] hover:scale-105 duration-150"
            />
            <motion.span
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                type: "spring",
                duration: 0.8,
                stiffness: 100,
                damping: 10,
                delay: 0.3,
              }}
              className="block mt-5 text-center max-sm:text-3xl text-[21px]"
            >
              {item.desc}
            </motion.span>
          </div>
        ))}
      </div>

      <motion.div
        initial={{ x: 50, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          type: "spring",
          duration: 0.8,
          stiffness: 100,
          damping: 12,
        }}
        className="flex max-sm:flex-col max-sm:p-5 flex-row justify-center gap-10 w-full p-10 mt-10 bg-(--about-bg)"
      >
        <div className="max-sm:w-full w-1/2">
          <h2 className="text-3xl font-semibold mb-5">About Our Services</h2>
          <p className="opacity-75 mb-5">
            We provide reliable and high-quality glass, aluminum, and iron
            fabrication services for both residential and commercial projects.
            Our work includes custom glass installations, aluminum doors and
            windows, iron gates, railings, grills, and other structural or
            decorative metal works. We focus on precision, durability, and clean
            finishing to ensure every project is functional, safe, and visually
            appealing.
          </p>

          <h2 className="mb-3 text-2xl">Advantages of Choosing Us</h2>
          <ul className="list-disc pl-10 mb-5">
            <li>High-quality materials for long-lasting results</li>
            <li>Clean and precise fabrication with attention to detail</li>
            <li>Custom designs based on client requirements</li>
            <li>Suitable for residential and commercial applications</li>
            <li>Reliable workmanship and timely project completion</li>
            <li>Friendly communication and professional service</li>
          </ul>

          <span className="block opacity-75">
            If you are interested in upgrading your home, improving your
            business space, or starting a new project, feel free to inquire with
            us anytime. We will be happy to discuss your needs and provide the
            right fabrication solution for you.
          </span>
        </div>

        <img src={AboutImg} className="max-sm:w-full w-1/2" alt="about image" />
      </motion.div>
    </div>
  );
};

export default Section;
