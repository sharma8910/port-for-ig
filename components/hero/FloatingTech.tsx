"use client";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export function FloatingTech() {
  const tech = [
    {
      label: "AI Engineering",
      detail: "Building app with Models",
      href: "https://drive.google.com/file/d/1IMSzF5nh2zhZwdQgjnzF81QNIpmsXDYa/view?usp=drive_link",
    },
  ];
  return (
    <div className="floating-tech">
      {tech.map(({ label, detail, href }, i) => (
        <motion.a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          className={`tech tech-${i}`}
          animate={{
            y: [0, i % 2 ? -10 : 9, 0],
            rotate: [0, i % 2 ? -1 : 1, 0],
          }}
          transition={{
            duration: 4 + (i % 3),
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{ y: -5, rotate: 0, scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="tech-mark" aria-hidden="true" />
          <span className="tech-copy">
            <strong>{label}</strong>
            <small>{detail}</small>
          </span>
          <ArrowUpRight className="tech-arrow" size={18} aria-hidden="true" />
        </motion.a>
      ))}
    </div>
  );
}

export function FloatingTechs() {
  const tech = [
    {
      label: "Desidn daTa Intensive app",
      detail: "System Design",
      href: "https://drive.google.com/file/d/14A_QsQbk1o4uRqf4D63RO_oFTzBL2u1w/view?usp=drive_link",
    },
  ];
  return (
    <div className="floating-tech">
      {tech.map(({ label, detail, href }, i) => (
        <motion.a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          className={`tech tech-${i}`}
          animate={{
            y: [0, i % 2 ? -10 : 9, 0],
            rotate: [0, i % 2 ? -1 : 1, 0],
          }}
          transition={{
            duration: 4 + (i % 3),
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{ y: -5, rotate: 0, scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="tech-mark" aria-hidden="true" />
          <span className="tech-copy">
            <strong>{label}</strong>
            <small>{detail}</small>
          </span>
          <ArrowUpRight className="tech-arrow" size={18} aria-hidden="true" />
        </motion.a>
      ))}
    </div>
  );
}

export function FloatingTechss() {
  const tech = [
    {
      label: "Fluent Python",
      detail: "Python intermde - ADV",
      href: "https://drive.google.com/file/d/1XhPBPv-ZdBf72UTZnWDQjARpilUafen3/view?usp=drive_link",
    },
  ];
  return (
    <div className="floating-tech">
      {tech.map(({ label, detail, href }, i) => (
        <motion.a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          className={`tech tech-${i}`}
          animate={{
            y: [0, i % 2 ? -10 : 9, 0],
            rotate: [0, i % 2 ? -1 : 1, 0],
          }}
          transition={{
            duration: 4 + (i % 3),
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{ y: -5, rotate: 0, scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="tech-mark" aria-hidden="true" />
          <span className="tech-copy">
            <strong>{label}</strong>
            <small>{detail}</small>
          </span>
          <ArrowUpRight className="tech-arrow" size={18} aria-hidden="true" />
        </motion.a>
      ))}
    </div>
  );
}
export function FloatingTechsss() {
  const tech = [
    {
      label: "Fundamentals OF data Engg",
      detail: "understanding concept ",
      href: "https://drive.google.com/file/d/1yNTNMoBB9YwhUkCd4d-6H80E9J3yMNwi/view?usp=drive_link",
    },
  ];
  return (
    <div className="floating-tech">
      {tech.map(({ label, detail, href }, i) => (
        <motion.a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          className={`tech tech-${i}`}
          animate={{
            y: [0, i % 2 ? -10 : 9, 0],
            rotate: [0, i % 2 ? -1 : 1, 0],
          }}
          transition={{
            duration: 4 + (i % 3),
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{ y: -5, rotate: 0, scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="tech-mark" aria-hidden="true" />
          <span className="tech-copy">
            <strong>{label}</strong>
            <small>{detail}</small>
          </span>
          <ArrowUpRight className="tech-arrow" size={18} aria-hidden="true" />
        </motion.a>
      ))}
    </div>
  );
}
