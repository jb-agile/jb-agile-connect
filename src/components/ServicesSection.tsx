import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";

const services = [
  {
    num: "01",
    title: "AI-Native Transformation",
    body: "We map how work actually flows today, then redesign it so AI agents carry the repetitive load and your people hold the decisions that need judgment. You get a clear operating model: which steps agents own, which steps humans approve, and what evidence each one leaves behind.",
    tag: "Consulting & process redesign · Primary buyer: CEOs, COOs & transformation leads",
    roi: "Starts from one operational journey with a measurable cost in delay, leakage or audit exposure, so the case for AI is proven before it is scaled.",
  },
  {
    num: "02",
    title: "Agents, Integration & Orchestration",
    body: "Agents are only as good as the systems they can see. We connect fragmented platforms, build the agents and workflows on top of them, and add the real-time tracking and alerts that keep operations visible end to end.",
    tag: "Build · Our AI-native engineering team, refined across engagements",
    roi: "Removes manual handoffs and duplicate entry, and gives agents a clean, reconciled picture of the work instead of a guess.",
  },
  {
    num: "03",
    title: "Training & Enablement",
    body: "Being AI-native is a way of working, not a tool. We train leaders, process owners and teams to direct agents, review their output and own the result, so the capability stays with you after we step back.",
    tag: "People · Leadership briefings, team workshops, hands-on coaching",
    roi: "Your organization keeps the skill, the runbooks and the confidence to extend AI to the next process without us.",
  },
  {
    num: "04",
    title: "Assurance & AI Governance",
    body: "Every automated step needs defined authority and a reviewable trail. We put the controls in: deterministic rules, reconciliation, exception ownership and audit-grade evidence. Nigehbaan, our platform, monitors it continuously and produces the proof.",
    tag: "Control · Operational Assurance today, AI governance as you scale",
    roi: "You can show a board, a regulator or a customer that AI is working inside the rules, with evidence rather than assurances.",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="scroll-mt-24 bg-surface-light py-24 lg:py-32">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-body text-sm font-semibold uppercase tracking-widest text-accent mb-4">
            Our Approach
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl font-extrabold text-text-dark mb-6">
            Transform. Build. Train. Prove.
          </h2>
          <p className="font-body text-lg max-w-2xl leading-relaxed text-muted-foreground">
            Becoming AI-native is not buying a tool. It is redesigning how work gets done, building
            the agents and systems to do it, equipping your people to lead them, and proving the
            whole thing stays under control. One team does all four.
          </p>
        </motion.div>

        <div className="divide-y divide-border-light border-t border-border-light">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="grid lg:grid-cols-[100px_1fr_260px] gap-4 lg:gap-8 items-start py-10"
            >
              <span className="font-heading text-4xl font-extrabold text-accent/40">
                {service.num}
              </span>
              <div>
                <h3 className="font-heading text-xl font-bold text-text-dark mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-base leading-relaxed text-muted-foreground max-w-2xl">
                  {service.body}
                </p>
              </div>
              <div className="lg:text-right lg:pt-1">
                <p className="font-body text-xs font-medium text-accent/70 mb-3">
                  {service.tag}
                </p>
                <p className="font-body text-xs leading-relaxed text-muted-foreground">
                  {service.roi}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="mt-8 font-body text-sm text-muted-foreground">
          <Link to="/operational-assurance" className="font-medium text-accent hover:underline">
            Operational Assurance: see the offer &rarr;
          </Link>
          <span className="mx-3 text-border-light">|</span>
          <a href="https://nigehbaansystems.com" target="_blank" rel="noopener noreferrer" className="font-medium text-accent hover:underline">
            Nigehbaan: the control platform &rarr;
          </a>
        </p>
      </div>
    </section>
  );
};

export default ServicesSection;
