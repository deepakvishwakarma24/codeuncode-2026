import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Sponsors = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const sponsors = [
    { name: "TechCorp", tier: "platinum", logo: "TC" },
    { name: "InnovateLabs", tier: "platinum", logo: "IL" },
    { name: "CodeMasters", tier: "gold", logo: "CM" },
    { name: "DevHub", tier: "gold", logo: "DH" },
    { name: "CloudTech", tier: "gold", logo: "CT" },
    { name: "DataFlow", tier: "silver", logo: "DF" },
    { name: "ByteWorks", tier: "silver", logo: "BW" },
    { name: "NetSphere", tier: "silver", logo: "NS" },
    { name: "AlgoTech", tier: "silver", logo: "AT" },
    { name: "CodeCraft", tier: "silver", logo: "CC" },
    { name: "TechVision", tier: "silver", logo: "TV" }
  ];

  const getTierColor = (tier) => {
    switch (tier) {
      case 'platinum':
        return 'from-gray-400 to-gray-600';
      case 'gold':
        return 'from-yellow-400 to-yellow-600';
      case 'silver':
        return 'from-gray-300 to-gray-400';
      default:
        return 'from-blue-400 to-blue-600';
    }
  };

  const getTierSize = (tier) => {
    switch (tier) {
      case 'platinum':
        return 'col-span-1 md:col-span-2 h-40';
      case 'gold':
        return 'col-span-1 h-32';
      case 'silver':
        return 'col-span-1 h-28';
      default:
        return 'col-span-1 h-28';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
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
            Our Sponsors
          </h2>
          <p className="text-lg sm:text-xl text-gray-600">
            Proudly supported by leading technology companies
          </p>
        </motion.div>

        {/* Platinum Sponsors */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold text-center text-gray-700 mb-6">Platinum Sponsors</h3>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {sponsors.filter(s => s.tier === 'platinum').map((sponsor, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-2xl shadow-xl p-8 flex items-center justify-center h-40 hover:shadow-2xl transition-all duration-300 border-2 border-gray-200 group"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-center">
                  <div className={`text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${getTierColor(sponsor.tier)} mb-2`}>
                    {sponsor.logo}
                  </div>
                  <div className="text-xl font-semibold text-gray-800">{sponsor.name}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Gold Sponsors */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-xl font-bold text-center text-gray-700 mb-6">Gold Sponsors</h3>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {sponsors.filter(s => s.tier === 'gold').map((sponsor, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-xl shadow-lg p-6 flex items-center justify-center h-32 hover:shadow-xl transition-all duration-300 border border-gray-200 group"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-center">
                  <div className={`text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${getTierColor(sponsor.tier)} mb-2`}>
                    {sponsor.logo}
                  </div>
                  <div className="text-lg font-semibold text-gray-800">{sponsor.name}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Silver Sponsors */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-xl font-bold text-center text-gray-700 mb-6">Silver Sponsors</h3>
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {sponsors.filter(s => s.tier === 'silver').map((sponsor, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-lg shadow-md p-4 flex items-center justify-center h-28 hover:shadow-lg transition-all duration-300 border border-gray-100 group"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-center">
                  <div className={`text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${getTierColor(sponsor.tier)} mb-1`}>
                    {sponsor.logo}
                  </div>
                  <div className="text-sm font-semibold text-gray-700">{sponsor.name}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p className="text-gray-600 mb-4">Interested in sponsoring?</p>
          <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
            Become a Sponsor
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Sponsors;
