// images
import ProjectImg1 from "../assets/proj-img-1.jpg";
import ProjectImg2 from "../assets/proj-img-2.png";
import ProjectImg3 from "../assets/proj-img-3.jpg";
import ProjectImg4 from "../assets/proj-img-4.jpg";
import ChooseUsImg from "../assets/img-11.png";

import { motion } from "motion/react";

type ProjectState = {
  image: string;
  title: string;
};

const Project = () => {
  const project: ProjectState[] = [
    {
      image: ProjectImg1,
      title: "Modern Glass, Aluminum & Iron Fabrication Solutions",
    },
    {
      image: ProjectImg2,
      title: "Precision Craftsmanship in Glass, Aluminum, and Iron Works",
    },
    {
      image: ProjectImg3,
      title: "Innovative Architectural Glass, Aluminum & Iron Designs",
    },
    {
      image: ProjectImg4,
      title: "Elegant Coastal Modern Beach House with Pool and Wide Veranda",
    },
  ];

  return (
    <div className="max-sm:p-5 p-10">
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
        className="font-semibold max-sm:text-3xl text-4xl max-sm:text-left text-center tracking-wide mb-3"
      >
        Our Successful Projects
      </motion.h1>
      <motion.span
        initial={{ x: 50, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          type: "spring",
          duration: 0.5,
          stiffness: 100,
          damping: 12,
        }}
        className="block opacity-75"
      >
        We specialize in high-quality glass, aluminum, and iron fabrication,
        delivering modern, durable, and aesthetically striking solutions for
        residential and commercial projects. From sleek balcony railings and
        window frames to secure gates and contemporary façades, our expert team
        combines precision craftsmanship with innovative design. Every project
        is tailored to meet client needs, ensuring functionality, safety, and
        elegance. Trust us to transform spaces with superior materials and
        attention to detail, creating lasting impressions and enhancing
        architectural beauty.
      </motion.span>

      {/* in the future it will be pagination */}
      <div className="flex max-sm:flex-col flex-row justify-between mt-10 mb-30 gap-5">
        {project.map((item, i) => (
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              type: "spring",
              duration: 1,
              stiffness: 100,
              damping: 12,
            }}
            className="max-sm:w-full w-[25%]"
            key={i}
          >
            <img
              src={item.image}
              alt={`${item.title} image`}
              className="h-62.5 rounded-sm w-full hover:scale-105 duration-200"
            />
            <span className="block mt-5 text-center">{item.title}</span>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          type: "spring",
          duration: 0.3,
          stiffness: 100,
          damping: 12,
        }}
      >
        <h1 className="max-sm:text-left text-center text-4xl font-semibold tracking-wide mb-15">
          Why Choose DGA&IFS
        </h1>
        <div className="flex max-sm:flex-col max-sm:gap-10 flex-row items-center gap-5">
          <img
            src={ChooseUsImg}
            alt="why choose us image"
            className="max-sm:w-full w-1/2"
          />

          <div className="max-sm:w-full w-1/2">
            <h2 className="text-2xl text-center font-semibold">
              Crafting Elegance: Precision Glass, Aluminum, and Iron Fabrication
              for Lasting Impressions
            </h2>
            <span className="block opacity-75 mt-5">
              We deliver exceptional glass, aluminum, and iron fabrication
              services with a focus on quality, durability, and design
              excellence. Our skilled team brings precision and creativity to
              every project, crafting everything from stylish railings and
              window frames to secure gates and modern façades. Each solution is
              customized to meet your specific needs, ensuring safety,
              functionality, and visual appeal. With superior materials and
              meticulous attention to detail, we transform spaces into elegant,
              lasting impressions.
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Project;
