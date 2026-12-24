import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { CvButton, SocialContainer, SocialIcons } from "./Footer/FooterStyles";
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import { cv } from "../assets";
import { education, courses } from "../constants";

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
          <CvButton
            onClick={() => window.open(cv, "_blank")}
          >
            Download CV
          </CvButton>
          <SocialIcons href="https://github.com/andreasverzin">
            <AiFillGithub size="2rem" />
          </SocialIcons>
          <SocialIcons href="https://www.linkedin.com/in/avfrontender">
            <AiFillLinkedin size="2rem" />
          </SocialIcons>
        </SocialContainer>
      </div>

      <motion.div
        variants={fadeIn("", "", 0.2, 1)}
        className="mt-10 grid md:grid-cols-2 gap-10 max-w-4xl"
      >
        {[
          { title: "Education", items: education },
          { title: "Courses", items: courses },
        ].map((list) => (
          <div key={list.title}>
            <h3 className="text-white text-[20px] font-bold">{list.title}</h3>
            <ul className="mt-3 space-y-3">
              {list.items.map((item) => (
                <li key={item.title}>
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-white-100 text-[16px] font-medium underline decoration-[#915eff] underline-offset-4 hover:text-white"
                    >
                      {item.title}
                    </a>
                  ) : (
                    <p className="text-white-100 text-[16px] font-medium">{item.title}</p>
                  )}
                  <p className="text-secondary text-[14px]">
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

export default SectionWrapper(About, "about");
