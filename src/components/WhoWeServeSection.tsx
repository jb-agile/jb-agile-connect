import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const personas = [
  {
    title: "COOs & Heads of Operations",
    quote:
      "I know where my teams lose time to manual work. I want agents to take that load, but I can't afford something going wrong that nobody notices.",
  },
  {
    title: "CEOs & Founders",
    quote:
      "My board is asking what our AI plan is. I need a partner who will actually make us AI-native, not hand me a strategy deck and leave.",
  },
  {
    title: "CTOs & Heads of Engineering",
    quote:
      "My systems work in isolation, so agents can't see the whole process. I need the data joined up and controls I can show an auditor before we automate anything that matters.",
  },
];

const WhoWeServeSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="who-we-serve" className="scroll-mt-24 bg-surface-light py-24 lg:py-32">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <p className="font-body text-sm font-semibold uppercase tracking-widest text-accent mb-4">
            Who We Work With
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl font-extrabold text-text-dark mb-6">
            Built for leaders who have to make AI work, and answer for it
          </h2>
          <p className="font-body text-lg max-w-[700px] mx-auto leading-relaxed" style={{ color: "#52525B" }}>
            We work with organizations under real pressure to adopt AI, often in regulated
            sectors where a mistake is expensive and has to be explained. Our method is
            domain-agnostic: the question is the same in a bank, a contact center, a hospital or a
            customs office. What can agents safely do, and how do you prove it?
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-x-8 gap-y-10 mt-16">
          {personas.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border-l-2 border-accent/30 pl-6"
            >
              <p className="font-heading text-lg italic text-text-dark leading-snug mb-4">
                "{p.quote}"
              </p>
              <p className="font-body text-xs font-semibold uppercase tracking-widest text-accent">
                {p.title}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoWeServeSection;
