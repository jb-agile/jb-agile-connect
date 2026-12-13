import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const MissionSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="scroll-mt-24 bg-surface-dark py-24 lg:py-32">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-16 items-start"
        >
          <h2 className="font-heading text-4xl lg:text-5xl font-extrabold text-text-light leading-tight max-w-[480px]">
            We don't hand you an AI strategy deck. We change how your organization works, and we stay to prove it.
          </h2>

          <div className="space-y-10">
            <div>
              <p className="font-body text-xs font-semibold uppercase tracking-widest text-accent mb-3">
                Mission
              </p>
              <p className="font-body text-lg leading-relaxed" style={{ color: "#A1A1AA" }}>
                To make organizations AI-native: agents doing the work, people making the judgment
                calls, and governance strong enough that leaders, auditors and regulators can trust
                the result.
              </p>
            </div>
            <div>
              <p className="font-body text-xs font-semibold uppercase tracking-widest text-accent mb-3">
                Vision
              </p>
              <p className="font-body text-lg leading-relaxed" style={{ color: "#A1A1AA" }}>
                A future where AI runs a large share of every organization's operations, and every
                automated decision is visible, accountable and provably under control. JB Agile
                builds that future with our clients; Nigehbaan is how they prove it.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MissionSection;
