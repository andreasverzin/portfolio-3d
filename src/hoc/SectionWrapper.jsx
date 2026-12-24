import { motion } from "framer-motion";

import { styles } from "../styles";
import { staggerContainer } from "../utils/motion";

const StarWrapper = (Component, idName) =>
  function HOC() {
    return (
      <motion.section
        variants={staggerContainer()}
        initial='hidden'
        whileInView='show'
        // Start as soon as the top of the section is 100px into the screen.
        // A share of the section ("25% visible") never happens for sections
        // taller than four screens, such as the work timeline on phones.
        viewport={{ once: true, amount: "some", margin: "0px 0px -100px 0px" }}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
      >
        <span className='hash-span' id={idName}>
          &nbsp;
        </span>

        <Component />
      </motion.section>
    );
  };

export default StarWrapper;
