import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const AboutStrip = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="bg-surface-dark py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="border-t border-white/10 pt-16 pb-16 border-b border-white/10">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="grid lg:grid-cols-2 gap-12 items-start">
            
            <p className="font-heading text-3xl lg:text-4xl italic text-accent font-bold leading-snug">
              "Agents do the work. Humans do the judgment. Governance makes it safe."
            </p>
            <p className="font-body text-lg leading-relaxed" style={{ color: "#A1A1AA" }}>
              Most AI programmes stall between the pilot and the real operation. The process data is
              fragmented, nobody owns what the agent decided, and there is no trail an auditor would
              accept. We close that gap. One team redesigns the process, builds the agents and the
              integration underneath them, trains your people, and puts the controls in place that
              let you scale AI with confidence instead of crossing your fingers.
            </p>
          </motion.div>
        </div>
      </div>
    </section>);

};

export default AboutStrip;
