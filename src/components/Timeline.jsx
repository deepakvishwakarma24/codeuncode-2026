import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Timeline = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const timelineEvents = [
    {
      date: "January 15, 2026",
      title: "Registration Opens",
      description: "Start your journey by registering for CodeUnCode 2026. Early bird discounts available!"
    },
    {
      date: "February 10, 2026",
      title: "Registration Closes",
      description: "Last day to register. Don't miss out on this incredible opportunity!"
    },
    {
      date: "February 20, 2026",
      title: "Prelims Round",
      description: "Online preliminary round. Solve challenging problems from the comfort of your home."
    },
    {
      date: "March 5, 2026",
      title: "Results Announced",
      description: "Top performers will be selected for the grand finals. Check your email for updates!"
    },
    {
      date: "March 20-22, 2026",
      title: "Grand Finals",
      description: "Three days of intense competition, workshops, and networking at our main venue."
    },
    {
      date: "March 22, 2026",
      title: "Award Ceremony",
      description: "Celebrate the winners and close the event with an unforgettable ceremony."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Event Timeline
          </h2>
          <p className="text-lg sm:text-xl text-gray-600">
            Mark your calendars! Here's what to expect throughout the event.
          </p>
        </motion.div>

        <motion.div
          className="relative"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Timeline line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-blue-500 to-cyan-500 transform sm:-translate-x-1/2" />

          {timelineEvents.map((event, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`relative mb-12 ${
                index % 2 === 0 ? 'sm:pr-1/2 sm:text-right' : 'sm:pl-1/2 sm:ml-auto'
              }`}
            >
              <div className={`flex items-center ${index % 2 === 0 ? 'sm:flex-row-reverse' : ''}`}>
                {/* Timeline dot */}
                <div className="absolute left-4 sm:left-1/2 w-4 h-4 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full transform sm:-translate-x-1/2 ring-4 ring-white shadow-lg z-10" />

                {/* Content card */}
                <div className={`ml-12 sm:ml-0 ${index % 2 === 0 ? 'sm:mr-12' : 'sm:ml-12'} w-full sm:w-5/12`}>
                  <motion.div
                    className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300 border border-gray-100"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 mb-2">
                      {event.date}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {event.title}
                    </h3>
                    <p className="text-gray-600">
                      {event.description}
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Timeline;
