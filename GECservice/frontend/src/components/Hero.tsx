import { motion } from 'motion/react';
import { Sparkles, Calendar, MapPin } from 'lucide-react';
import { FloatingParticles } from './FloatingParticles';
import { useEffect, useState } from 'react';

export function Hero() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const eventDate = new Date('2025-11-07T18:00:00').getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = eventDate - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-900 via-pink-700 to-orange-600">
      <FloatingParticles />
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }} />
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        {/* Animated Main Title */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <motion.div
            animate={{
              rotateX: [0, 5, 0],
              rotateY: [0, -5, 5, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformStyle: 'preserve-3d' }}
            className="inline-block"
          >
            <h1 className="text-5xl sm:text-7xl lg:text-8xl text-yellow-300 tracking-wider drop-shadow-2xl mb-4"
                style={{
                  textShadow: '0 0 20px rgba(253, 224, 71, 0.5), 0 0 40px rgba(253, 224, 71, 0.3)',
                  fontFamily: 'Impact, sans-serif',
                }}>
              SHARAT UTSAV
            </h1>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-2xl sm:text-4xl lg:text-5xl text-white mb-4"
          >
            Celebrate <span className="text-yellow-300">Culture</span> & <span className="text-yellow-300">Tradition</span>
          </motion.h2>
        </motion.div>

        {/* Event Details */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-6 mb-8 inline-block border border-white border-opacity-30"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-black">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-yellow-400" />
              <span className="font-medium">7th - 8th November 2025</span>
            </div>
            <div className="hidden sm:block w-px h-6 bg-gray-800 bg-opacity-40" />
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-yellow-400" />
              <span className="font-medium">GEC AUTONOMOUS</span>
            </div>
          </div>
        </motion.div>

        {/* Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mb-8"
        >
          <p className="text-white text-xl mb-4 flex items-center justify-center gap-2">
            <Sparkles className="h-5 w-5 text-yellow-300" />
            Event Starts In
            <Sparkles className="h-5 w-5 text-yellow-300" />
          </p>
          <div className="grid grid-cols-4 gap-3 sm:gap-6 max-w-2xl mx-auto">
            {[
              { label: 'Days', value: timeLeft.days },
              { label: 'Hours', value: timeLeft.hours },
              { label: 'Minutes', value: timeLeft.minutes },
              { label: 'Seconds', value: timeLeft.seconds },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-4 border border-white border-opacity-30"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="text-3xl sm:text-5xl text-black mb-1 drop-shadow-lg">
                  {String(item.value).padStart(2, '0')}
                </div>
                <div className="text-black text-xs sm:text-sm font-medium opacity-80">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#events"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-yellow-400 text-purple-900 px-8 py-3 rounded-full shadow-lg hover:bg-yellow-300 transition-colors"
          >
            Explore Events
          </motion.a>
          <motion.a
            href="#announcements"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white bg-opacity-20 backdrop-blur-sm text-white px-8 py-3 rounded-full border border-white border-opacity-30 hover:bg-opacity-30 transition-colors"
          >
            View Schedule
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
          <motion.div
            className="w-1.5 h-1.5 bg-white rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
