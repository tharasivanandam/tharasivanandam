import { motion, useReducedMotion } from 'framer-motion';
import { FaCloud, FaCode, FaShieldAlt, FaTools, FaClipboardCheck } from 'react-icons/fa';
import { skills } from '../../data/resume';
import { childVariants, noMotionVariants } from '../../utils/animations';
import SectionWrapper from '../layout/SectionWrapper';
import Badge from '../ui/Badge';

const categoryIcons = {
  'Cloud & Infrastructure': FaCloud,
  'Programming & Automation': FaCode,
  'Network Security': FaShieldAlt,
  'Security Tools & Forensics': FaTools,
  'Risk & Compliance': FaClipboardCheck,
};

const Skills = () => {
  const reduceMotion = useReducedMotion();
  const variants = reduceMotion ? noMotionVariants : childVariants;

  return (
    <SectionWrapper id="skills" title="Skills" eyebrow="Technical toolkit" background="light">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.08fr_0.92fr]">
        <motion.div variants={variants} className="rounded bg-white p-6 shadow-card">
          <h3 className="mb-6 text-lg font-bold text-navy">Areas of Experience</h3>
          <div className="space-y-4">
            {skills.focus.map((item) => (
              <div key={item.label} className="border-l-2 border-teal bg-light p-3">
                <h4 className="text-sm font-bold text-navy">{item.label}</h4>
                <p className="mt-2 text-sm leading-6 text-mid">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div variants={variants} className="rounded bg-white p-6 shadow-card">
          <h3 className="mb-6 text-lg font-bold text-navy">Tools and Platforms</h3>
          <div className="space-y-5">
            {Object.entries(skills.badges).map(([category, items]) => {
              const Icon = categoryIcons[category as keyof typeof categoryIcons];
              return (
                <div key={category}>
                  <div className="mb-3 flex items-center gap-2 text-sm font-bold text-navy">
                    <Icon className="text-teal" aria-hidden="true" />
                    {category}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <Badge key={item} className="transition-shadow hover:shadow-card">{item}</Badge>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
        <motion.div variants={variants} className="rounded bg-white p-6 shadow-card">
          <h3 className="mb-6 text-lg font-bold text-navy">Applied Competencies</h3>
          <div className="space-y-4">
            {skills.evidence.map((item) => (
              <div key={item.label} className="rounded border border-border bg-light p-4">
                <h4 className="text-sm font-bold text-navy">{item.label}</h4>
                <p className="mt-2 text-sm leading-6 text-mid">{item.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default Skills;
