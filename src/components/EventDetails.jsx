import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const EventDetails = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    {
      icon: "🏆",
      title: "Competitive Coding",
      description: "Challenge yourself with algorithmic problems and compete with the best minds in the country."
    },
    {
      icon: "💡",
      title: "Innovation Showcase",
      description: "Present your groundbreaking projects and ideas to industry leaders and potential investors."
    },
    {
      icon: "🤝",
      title: "Networking Hub",
      description: "Connect with fellow developers, mentors, and tech companies looking for talented individuals."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            About the Event
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            CodeUnCode 2026 is the premier coding competition and innovation festival bringing together 
            the brightest minds in technology. Join us for an unforgettable experience of learning, 
            competing, and networking.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {highlights.map((highlight, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow duration-300 border border-gray-100"
            >
              <div className="text-6xl mb-4">{highlight.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {highlight.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {highlight.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 sm:p-12 text-center text-white shadow-2xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-3xl sm:text-4xl font-bold mb-4">
            Why Participate?
          </h3>
          <p className="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto">
            Win exciting prizes worth ₹10 Lakhs, get mentorship from industry experts, 
            and unlock opportunities with top tech companies. Whether you're a beginner or 
            an expert, there's something for everyone!
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default EventDetails;
