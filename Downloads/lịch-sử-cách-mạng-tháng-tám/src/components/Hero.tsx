import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-4 py-20 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
        {/* Background pattern or texture could go here */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-historical-gold)_0%,_transparent_70%)] opacity-20"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-6xl mx-auto z-10 mb-12"
      >
        <span className="text-historical-red font-bold tracking-widest uppercase text-sm mb-4 block">
          Lịch sử Việt Nam
        </span>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-900 leading-tight">
          Cách mạng Tháng Tám <br/>
          <span className="text-historical-red">1945</span>
        </h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto italic font-serif">
          "Dân ta phải biết sử ta, cho tường gốc tích nước nhà Việt Nam"
        </p>
      </motion.div>

      {/* Video Player */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="w-full max-w-6xl aspect-video bg-gray-900 rounded-xl shadow-2xl overflow-hidden border-4 border-white/50 relative group"
      >
        <video 
          className="w-full h-full object-cover"
          controls
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/video.mp4" type="video/mp4" />
          Trình duyệt của bạn không hỗ trợ thẻ video.
        </video>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <span className="text-sm text-gray-500 uppercase tracking-widest">Cuộn xuống</span>
      </motion.div>
    </section>
  );
}
