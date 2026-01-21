import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Palette, Code, Lightbulb, Bot, BarChart3, Globe } from 'lucide-react';

const skills = [
  {
    icon: Globe,
    name: 'Go High Level',
    description: 'Expert in building funnels, websites, and automation workflows.',
  },
  {
    icon: Code,
    name: 'Web Development',
    description: 'HTML, CSS, and custom code implementations.',
  },
  {
    icon: Bot,
    name: 'AI Tools',
    description: 'Leveraging AI for enhanced productivity and creativity.',
  },
  {
    icon: BarChart3,
    name: 'Wordpress',
    description: 'Data-driven decisions with conversion tracking.',
  },
  {
    icon: Lightbulb,
    name: 'Creative Design',
    description: 'Visual storytelling that captures attention.',
  },
];

const toolLogos = [
  { name: 'Go High Level', color: 'bg-blue-500' },
  { name: 'Wordpress', color: 'bg-pink-500' },
  { name: 'Canva', color: 'bg-cyan-500' },
  { name: 'ChatGPT', color: 'bg-green-500' },
  { name: 'Make', color: 'bg-orange-500' },
  { name: 'Stripe', color: 'bg-violet-500' },
];

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="section-padding bg-secondary/30">
      <div className="container-narrow">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium mb-4 tracking-wider uppercase text-sm">
            Expertise
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-6">
            Skills & Tools
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The tools and technologies I use to bring your ideas to life.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="p-6 bg-background rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <skill.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {skill.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mt-1">
                    {skill.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <p className="text-sm text-muted-foreground mb-6">Tools I work with daily</p>
          <div className="flex flex-wrap justify-center gap-4">
            {toolLogos.map((tool) => (
              <div
                key={tool.name}
                className="px-6 py-3 bg-background rounded-xl shadow-sm flex items-center gap-3 hover:shadow-md transition-shadow"
              >
                <div className={`w-3 h-3 rounded-full ${tool.color}`} />
                <span className="text-sm font-medium text-foreground">{tool.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
