import { motion } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { CvButton, SocialContainer, SocialIcons } from "./Footer/FooterStyles";
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import { cv } from "../assets";

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Summary</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
      >
        I’m a Frontend Solutions Architect with 12+ years of experience building web applications with
        JavaScript, TypeScript and React. At WA Technology I lead frontend architecture for a multi-brand
        iGaming platform: we migrated 7 brands from a legacy PHP/jQuery stack to React and Next.js and cut page
        load time by 30%, and I mentor a team of 10 developers. I’m experienced in cross-team delivery, from
        roadmap planning with leadership to shipping features for B2B clients.
      </motion.p>

      <div className="mt-4 flex flex-wrap gap-2">
        <SocialContainer>
          <CvButton href={cv} download="Andrey_Verzin_CV.pdf">
            Download CV
          </CvButton>
          <SocialIcons href="https://github.com/andreasverzin" aria-label="GitHub">
            <AiFillGithub size="2rem" />
          </SocialIcons>
          <SocialIcons href="https://www.linkedin.com/in/avfrontender" aria-label="LinkedIn">
            <AiFillLinkedin size="2rem" />
          </SocialIcons>
        </SocialContainer>
      </div>
    </>
  );
};

const AboutSection = SectionWrapper(About, "about");

export default AboutSection;
