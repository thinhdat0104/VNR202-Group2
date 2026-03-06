

import Hero from './components/Hero';
import Navigation from './components/Navigation';
import Section from './components/Section';
import { lessonContent } from './data/content';

export default function App() {
  return (
    <div className="min-h-screen bg-paper selection:bg-historical-gold/30">
      <Navigation />
      
      <main>
        <Hero />
        
        <div className="relative">
          
          {lessonContent.map((section, index) => (
            <Section 
              key={section.id}
              id={section.id}
              title={section.title}
              intro={section.intro}
              content={section.content}
              // @ts-ignore - image property exists on some sections
              image={(section as any).image}
              index={index}
            />
          ))}
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-12 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h3 className="font-serif text-2xl mb-4 text-historical-gold">Lịch sử Cách mạng Tháng Tám</h3>
          <p className="text-gray-400 text-sm">
            Bài thuyết trình ôn tập lịch sử Việt Nam
          </p>
          <div className="mt-8 pt-8 border-t border-gray-800 text-xs text-gray-500">
            © 2026 Made by VNR202-Half2_SE1701-Group 2. Tài liệu học tập.
          </div>
        </div>
      </footer>
    </div>
  );
}
