import { motion } from 'motion/react';
import { BookOpen, Flag, Star, Award } from 'lucide-react';
import React from 'react';

interface ContentItem {
  heading: string;
  text?: string;
  list?: string[];
  image?: string;
}

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  content: ContentItem[];
  index: number;
  image?: string;
}

const icons = [BookOpen, Flag, Star, Award];

const Section: React.FC<SectionProps> = ({ id, title, intro, content, index, image }) => {
  const Icon = icons[index % icons.length];
  const isEven = index % 2 === 0;

  return (
    <section id={id} className={`py-20 px-4 md:px-8 ${isEven ? 'bg-white' : 'bg-paper'}`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 rounded-full bg-historical-red/10 flex items-center justify-center shrink-0">
            <Icon className="w-6 h-6 text-historical-red" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 border-b-2 border-historical-gold/30 pb-2 w-full">
            {title}
          </h2>
        </div>

        {intro && (
          <p className="text-xl text-gray-700 mb-10 italic font-serif border-l-4 border-historical-red pl-6 py-2 bg-historical-red/5 rounded-r-lg">
            {intro}
          </p>
        )}

        {image && (
          <div className="mb-12 rounded-xl overflow-hidden shadow-md border-4 border-white">
            <img 
              src={image} 
              alt={title} 
              className="w-full h-64 md:h-96 object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        )}

        <div className={`grid gap-8 grid-cols-1 md:grid-cols-2 ${id === 'section-1' ? 'lg:grid-cols-3' : ''}`}>
          {content.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1 }}
              className={`bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow ${
                !item.text && item.list ? 'md:col-span-2' : ''
              }`}
            >
              <h3 className="text-xl font-bold text-historical-red mb-4 font-serif">
                {item.heading}
              </h3>
              
              {item.image && (
                <div className="mb-4 overflow-hidden rounded-lg shadow-sm">
                  <img 
                    src={item.image} 
                    alt={item.heading}
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              
              {item.text && (
                <p className="text-gray-700 leading-relaxed text-justify">
                  {item.text}
                </p>
              )}

              {item.list && (
                <ul className="space-y-3 mt-4">
                  {item.list.map((li, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-historical-gold mt-2 shrink-0" />
                      <span className="text-gray-700 leading-relaxed">{li}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Section;
