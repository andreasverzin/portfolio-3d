import { motion } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { education, courses } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const lists = [
  { title: "Education", items: education },
  { title: "Courses", items: courses },
];

const Education = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Learning</p>
        <h2 className={styles.sectionHeadText}>Education & Courses</h2>
      </motion.div>

      <motion.div
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-10 grid md:grid-cols-2 gap-10"
      >
        {lists.map((list) => (
          <div key={list.title}>
            <h3 className="text-white text-[24px] font-bold">{list.title}</h3>
            <ul className="mt-4 space-y-4">
              {list.items.map((item) => (
                <li key={item.title}>
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-white-100 text-[17px] font-medium underline decoration-[#915eff] underline-offset-4 hover:text-white"
                    >
                      {item.title}
                    </a>
                  ) : (
                    <p className="text-white-100 text-[17px] font-medium">
                      {item.title}
                    </p>
                  )}
                  <p className="text-secondary text-[15px]">
                    {item.school} · {item.date}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </motion.div>
    </>
  );
};

const EducationSection = SectionWrapper(Education, "education");

export default EducationSection;
