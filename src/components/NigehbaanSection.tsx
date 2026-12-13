import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const layers = [
  {
    stage: "Today",
    title: "Security and compliance evidence",
    body: "Continuous monitoring of your systems and people, with evidence mapped to your regulator's controls, running inside your own boundary.",
  },
  {
    stage: "The bridge",
    title: "Process assurance",
    body: "Every critical journey tracked and reconciled, every exception owned, every step leaving a trail an auditor would accept.",
  },
  {
    stage: "Where it is going",
    title: "AI governance and control",
    body: "What each agent did, under whose authority, against which rule, and who approved it. Proof that AI is working inside the lines.",
  },
];

const NigehbaanSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="nigehbaan" className="scroll-mt-24 bg-surface-dark py-24 lg:py-32">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-12 items-end mb-16"
        >
          <div>
            <p className="font-body text-sm font-semibold uppercase tracking-widest text-accent mb-4">
              Our platform
            </p>
            <h2 className="font-heading text-4xl lg:text-5xl font-extrabold text-text-light leading-tight">
              JB Agile makes you <span className="whitespace-nowrap">AI-native.</span>
              <br />
              <span className="text-accent">Nigehbaan proves it's under control.</span>
            </h2>
          </div>
          <p className="font-body text-lg leading-relaxed" style={{ color: "#A1A1AA" }}>
            Nigehbaan, meaning "guardian", is the sovereign monitoring and evidence platform built by
            our team. It watches your people, systems and AI continuously, inside your boundary, and
            turns what it sees into evidence your board, auditors and regulators can rely on. The more
            work you hand to agents, the more that proof matters.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {layers.map((l, i) => (
            <motion.div
              key={l.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
              className="rounded-xl border border-white/10 p-8"
            >
              <p className="font-mono text-xs uppercase tracking-widest text-accent mb-4">{l.stage}</p>
              <h3 className="font-heading text-xl font-bold text-text-light mb-3">{l.title}</h3>
              <p className="font-body text-base leading-relaxed" style={{ color: "#A1A1AA" }}>
                {l.body}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12"
        >
          <a
            href="https://nigehbaansystems.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-body font-semibold text-accent hover:text-accent-hover"
          >
            Visit nigehbaansystems.com
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default NigehbaanSection;
