import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies, skills } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { styles } from "../styles";
import { motion } from "framer-motion";

const Tech = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center`}>In my work I use</p>
        <h2 className={`${styles.sectionHeadText} text-center mb-10`}>Technologies</h2>
      </motion.div>
      <div className="flex flex-row flex-wrap justify-center gap-10">
        {technologies.map((technology) => (
          <div className="w-28 h-28" key={technology.name}>
            <BallCanvas icon={technology.icon} />
          </div>
        ))}
      </div>

      <motion.div
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {skills.map((group) => (
          <div key={group.title} className="bg-tertiary rounded-2xl p-6">
            <h3 className="text-white text-[18px] font-bold">{group.title}</h3>
            <p className="mt-2 text-secondary text-[14px] leading-[24px]">
              {group.items}
            </p>
          </div>
        ))}
      </motion.div>
    </>
  );
};

const TechSection = SectionWrapper(Tech, "tech");

export default TechSection;
