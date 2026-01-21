import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';

const categories = ['All', 'Go High Level', 'Wordpress'];

const projects = [
  {
    id: 1,
    title: 'UpRaise Construction',
    category: 'Go High Level',
    description: 'A service that offers residential, commercial, and handyman solutions with a quote form to connect with customers.',
    image: 'https://static.wixstatic.com/media/22ce31_5964253ed5ad4c57917ddf337ee42837~mv2.png/v1/crop/x_0,y_149,w_2880,h_1570/fill/w_800,h_435,al_c,q_85,enc_avif,quality_auto/Screenshot%202025-05-30%20at%204_42_35%E2%80%AFpm.png',
    tools: ['Go High Level', 'Landing Page'],
    url: 'https://app.gohighlevel.com/v2/preview/4kW2lhxFYA209cnBAhK3?notrack=true',
  },
  {
    id: 2,
    title: 'Birdy Boost',
    category: 'Go High Level',
    description: 'Birdy Boost’s FastGrowth service that offers AI‑powered digital marketing support to help mortgage brokers and real estate professionals get more leads, improve conversions, and grow their business online.',
    image: 'https://static.wixstatic.com/media/22ce31_b92fee4620b747c7929c210fa85929dd~mv2.png/v1/crop/x_0,y_182,w_2880,h_1603/fill/w_800,h_445,al_c,q_85,enc_avif,quality_auto/22ce31_b92fee4620b747c7929c210fa85929dd~mv2.png',
    tools: ['Go High Level', 'Automation'],
    url: 'https://birdyboost.com/fastgrowth-4247',
  },
  {
    id: 3,
    title: 'Accessave',
    category: 'Wordpress',
    description: 'A service that sends a daily list of off‑market small business deals and hidden opportunities straight to your inbox so you can find and evaluate them before they hit big marketplaces.',
    image: 'https://static.wixstatic.com/media/22ce31_9723edf40509418e9b99b583b38886ef~mv2.png/v1/crop/x_0,y_304,w_2940,h_1608/fill/w_800,h_437,al_c,q_85,enc_avif,quality_auto/Screenshot%202026-01-05%20at%201_20_31%E2%80%AFPM.png',
    tools: ['Wordpress'],
    url: 'https://accessave.com/',
  },
  {
    id: 4,
title: 'Zana’s Quality Home Service',
category: 'Go High Level',
description: 'Complete website for a service-based business with booking integration.',
image: '/Zana copy.png',
tools: ['Go High Level', 'Home Service'],
url: 'https://www.zanahomeservice.com/',

  },
  {
    id: 5,
    title: 'QuoteFollow',
    category: 'Wordpress',
    description: 'Clean dashboard design with data visualization components.',
    image: '/quotefollow copy.png',
    tools: ['Wordpress', 'Design Systems'],
    url: '',
  },
  {
    id: 6,
    title: 'HomeRemoderAI',
    category: 'Go High Level',
    description: 'Home Remodeler AI that shows how the platform uses AI to handle calls, texts, lead follow‑ups, bookings, and reviews so home remodeling companies can get more jobs and grow their client base.',
    image: 'https://static.wixstatic.com/media/22ce31_ffc999dcf86c4d4499ee53510f503f16~mv2.png/v1/crop/x_0,y_240,w_2930,h_1672/fill/w_800,h_456,al_c,q_85,enc_avif,quality_auto/Screenshot%202026-01-05%20at%201_10_05%E2%80%AFPM.png',
    tools: ['Go High Level', 'SEO'],
    url: 'https://homeremodeler.ai/',
  },
];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="section-padding">
      <div className="container-narrow">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium mb-4 tracking-wider uppercase text-sm">
            Portfolio
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-6">
            Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of my recent work, showcasing websites and designs that drive results.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center gap-4 mb-12 flex-wrap"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group bg-card rounded-2xl overflow-hidden shadow-sm card-hover"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-background text-foreground rounded-full text-sm font-medium flex items-center gap-2 hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    View Project <ExternalLink size={14} />
                  </a>
                </div>
              </div>
              <div className="p-6">
                <span className="text-xs text-primary font-medium tracking-wider uppercase">
                  {project.category}
                </span>
                <h3 className="font-display text-xl font-semibold text-foreground mt-2 mb-3">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
