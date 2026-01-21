import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles, Target, Zap } from 'lucide-react';

const highlights = [
  {
    icon: Sparkles,
    title: 'Creative Design',
    description: 'Crafting visually stunning websites that capture attention and leave lasting impressions.',
  },
  {
    icon: Target,
    title: 'Results-Focused',
    description: 'Building websites that convert visitors into customers and drive business growth.',
  },
  {
    icon: Zap,
    title: 'Fast & Efficient',
    description: 'Quick turnaround times without compromising on quality or attention to detail.',
  },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="container-narrow">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Content */}
          <div>
            <p className="text-primary font-medium mb-4 tracking-wider uppercase text-sm">
              About Me
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-6">
              Turning Ideas Into Digital Experiences
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I am a website designer and developer specializing in Go High Level. With experience 
                creating websites that are both visually appealing and highly functional, I focus on 
                delivering solutions that help businesses grow.
              </p>
              <p>
                My goal is to build websites that are simple, clear, and effective—designed to 
                convert visitors into loyal customers. I combine creative design with strategic 
                thinking to deliver results that exceed expectations.
              </p>
              <p>
                Whether you need a complete website overhaul or a fresh new design, I'm here to 
                bring your vision to life with precision and care.
              </p>
            </div>

            <motion.a
              href="https://0d0c0bbe-d278-4665-9bc9-c9ea0e84c47b.filesusr.com/ugd/22ce31_9b3edc5c1c6e4452969ee6b71652aad1.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block mt-8 px-8 py-4 border-2 border-primary text-primary rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Download My CV
            </motion.a>
          </div>

          {/* Highlights */}
          <div className="space-y-6">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="flex gap-5 p-6 bg-background rounded-2xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
