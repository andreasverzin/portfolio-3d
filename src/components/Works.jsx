import { useState } from "react";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { link } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { CvButton as LinkButton } from "./Footer/FooterStyles";

// Small cards shown before "Show more". With up to 6 projects in all (the
// featured one and 5 small cards) everything is shown and there is no button.
const MAX_WITHOUT_BUTTON = 5;
const COLLAPSED_COUNT = 3;

const Tags = ({ name, tags }) => (
  <div className="mt-4 flex flex-wrap gap-2">
    {tags.map((tag) => (
      <p key={`${name}-${tag.name}`} className={`text-[14px] ${tag.color}`}>
        #{tag.name}
      </p>
    ))}
  </div>
);

const FeaturedCard = ({
  name,
  description,
  stats,
  tags,
  image,
  source_code_link,
  link_label,
}) => (
  <motion.div
    variants={fadeIn("up", "spring", 0, 0.75)}
    className="bg-tertiary p-5 rounded-2xl flex flex-col lg:flex-row gap-6 lg:gap-10"
  >
    <img
      src={image}
      alt={`Screenshot of ${name}`}
      width={1200}
      height={800}
      loading="lazy"
      decoding="async"
      // Square on phones: it zooms in on the middle of the picture, which would
      // be too small to make out at its full width.
      className="w-full h-auto lg:w-[56%] aspect-square sm:aspect-[3/2] object-cover rounded-2xl self-center"
    />

    <div className="flex-1 flex flex-col justify-center lg:pr-5">
      <h3 className="text-white font-bold text-[24px] sm:text-[30px]">{name}</h3>
      <p className="mt-2 text-secondary text-[14px] sm:text-[16px] sm:leading-[26px]">{description}</p>

      {stats && (
        <dl className="mt-6 flex flex-wrap gap-x-6 sm:gap-x-8 gap-y-4">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="text-secondary text-[14px]">{label}</dt>
              <dd className="text-white font-bold text-[26px] leading-tight">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      <Tags name={name} tags={tags} />

      {source_code_link && (
        <LinkButton
          href={source_code_link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 text-center !w-full !mr-0 sm:!w-fit"
          style={{ backgroundColor: "#915eff" }}
        >
          {link_label ?? "Open project"}
        </LinkButton>
      )}
    </div>
  </motion.div>
);

const ProjectCard = ({
    index,
    addedLater,
    name,
    description,
    tags,
    image,
    source_code_link,
  }) => {
  return (
    <motion.div
      variants={fadeIn("up", "spring", index * (addedLater ? 0.1 : 0.5), 0.75)}
      // The section's reveal has already run when "Show more" adds a card, so
      // such a card has to start its own animation or it stays hidden.
      {...(addedLater && { initial: "hidden", animate: "show" })}
    >
      <Tilt
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-tertiary p-5 rounded-2xl w-full h-full"
      >
        {/* The screenshots' own proportions, so nothing is cut off at any width. */}
        <div className="relative w-full aspect-[18/13]">
          <img
            src={image}
            alt={`Screenshot of ${name}`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover rounded-2xl"
          />

          {source_code_link && (
            <div className="absolute inset-0 flex justify-end m-3 card-img_hover">
              <a
                href={source_code_link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${name}`}
                className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer"
              >
                <img
                  src={link}
                  alt=""
                  className="w-1/2 h-1/2 object-contain"
                />
              </a>
            </div>
          )}
        </div>

        <div className="mt-5">
          <h3 className="text-white font-bold text-[24px]">{name}</h3>
          <p className="mt-2 text-secondary text-[14px]">{description}</p>
        </div>

        <Tags name={name} tags={tags} />
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  const [expanded, setExpanded] = useState(false);
  const featured = projects.find((project) => project.featured);
  const others = projects.filter((project) => project !== featured);
  const collapsible = others.length > MAX_WITHOUT_BUTTON;
  const shown =
    collapsible && !expanded ? others.slice(0, COLLAPSED_COUNT) : others;

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} `}>My work</p>
        <h2 className={`${styles.sectionHeadText}`}>Projects</h2>
      </motion.div>

      <div className="mt-20 flex flex-col gap-7">
        {featured && <FeaturedCard {...featured} />}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {shown.map((project, index) => (
            <ProjectCard
              key={project.name}
              index={expanded ? index % COLLAPSED_COUNT : index}
              addedLater={expanded && index >= COLLAPSED_COUNT}
              {...project}
            />
          ))}
        </div>

        {collapsible && (
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
            className="self-center bg-tertiary text-white font-bold py-3 px-8 rounded-xl"
          >
            {expanded ? "Show less" : `Show ${others.length - shown.length} more`}
          </button>
        )}
      </div>
    </>
  );
};

const WorksSection = SectionWrapper(Works, "projects");

export default WorksSection;
