import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';

const Courses = () => {
  const courses = [
    {
      title: 'Guitar',
      icon: '🎸',
      description: 'Master both acoustic and electric guitar with comprehensive instruction covering technique, theory, and performance.',
      levels: ['Beginner', 'Intermediate', 'Advanced'],
      topics: [
        'Chord progressions and strumming patterns',
        'Fingerstyle and picking techniques',
        'Music theory and improvisation',
        'Genre-specific styles (Rock, Blues, Jazz, Classical)',
        'Songwriting and composition',
        'Performance and stage presence'
      ],
      duration: '30, 45, or 60 minutes',
      available: true
    },
    {
      title: 'Piano',
      icon: '🎹',
      description: 'Learn classical and contemporary piano with expert guidance in technique, sight-reading, and musical expression.',
      levels: ['Beginner', 'Intermediate', 'Advanced'],
      topics: [
        'Proper hand position and technique',
        'Sight-reading and music notation',
        'Classical repertoire and modern pieces',
        'Scales, arpeggios, and exercises',
        'Music theory and harmony',
        'Performance preparation'
      ],
      duration: '30, 45, or 60 minutes',
      available: true
    },
    {
      title: 'Vocal',
      icon: '🎤',
      description: 'Develop your voice with professional training in technique, breath control, and performance across multiple genres.',
      levels: ['Beginner', 'Intermediate', 'Advanced'],
      topics: [
        'Breathing techniques and vocal health',
        'Pitch control and tone development',
        'Range expansion and vocal exercises',
        'Performance techniques and stage presence',
        'Genre-specific styles (Pop, R&B, Classical, Jazz)',
        'Microphone technique and recording'
      ],
      duration: '30, 45, or 60 minutes',
      available: true
    },
    {
      title: 'Music Production',
      icon: '🎧',
      description: 'Create professional music with modern DAWs, mixing, mastering, and sound design techniques.',
      levels: ['Beginner', 'Intermediate', 'Advanced'],
      topics: [
        'Digital Audio Workstation (DAW) fundamentals',
        'Recording and audio engineering',
        'Mixing and mastering techniques',
        'Sound design and synthesis',
        'Beat making and arrangement',
        'Music business and distribution'
      ],
      duration: '45 or 60 minutes',
      available: false,
      comingSoon: true
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              Our <span className="text-gradient">Courses</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive music education programs designed for all skill levels
            </p>
          </motion.div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {courses.map((course, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`bg-gray-900 rounded-2xl overflow-hidden border-2 ${
                  course.available ? 'border-gold-500' : 'border-gray-700'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
                  {/* Course Header */}
                  <div className="lg:col-span-1">
                    <div className="text-7xl mb-4">{course.icon}</div>
                    <h2 className="text-3xl font-display font-bold mb-4">{course.title}</h2>
                    <p className="text-gray-400 mb-6">{course.description}</p>
                    
                    {/* Skill Levels */}
                    <div className="mb-6">
                      <h3 className="text-sm font-semibold text-gold-400 mb-3">SKILL LEVELS</h3>
                      <div className="flex flex-wrap gap-2">
                        {course.levels.map((level, idx) => (
                          <span
                            key={idx}
                            className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm border border-gray-700"
                          >
                            {level}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Duration */}
                    <div className="mb-6">
                      <h3 className="text-sm font-semibold text-gold-400 mb-2">LESSON DURATION</h3>
                      <p className="text-gray-300">{course.duration}</p>
                    </div>

                    {/* Status Badge */}
                    {course.comingSoon ? (
                      <span className="inline-block bg-gold-500 text-gray-900 px-4 py-2 rounded-full font-semibold text-sm">
                        Coming Soon
                      </span>
                    ) : (
                      <span className="inline-block bg-green-500 text-white px-4 py-2 rounded-full font-semibold text-sm">
                        Available Now
                      </span>
                    )}
                  </div>

                  {/* Course Content */}
                  <div className="lg:col-span-2">
                    <h3 className="text-xl font-display font-bold mb-4">What You'll Learn</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                      {course.topics.map((topic, idx) => (
                        <div key={idx} className="flex items-start">
                          <svg
                            className="w-5 h-5 text-gold-400 mr-3 mt-1 flex-shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          <span className="text-gray-300">{topic}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <div className="flex flex-col sm:flex-row gap-4">
                      {course.available ? (
                        <>
                          <Button to="/contact">Book Now</Button>
                          <Button to="/pricing" variant="secondary">View Pricing</Button>
                        </>
                      ) : (
                        <Button to="/contact" variant="secondary">
                          Join Waitlist
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Every Course <span className="text-gradient">Includes</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: '👨‍🏫',
                title: 'Expert Instructors',
                description: 'Learn from professional musicians'
              },
              {
                icon: '📚',
                title: 'Custom Materials',
                description: 'Personalized lesson plans and resources'
              },
              {
                icon: '🎯',
                title: 'Goal-Oriented',
                description: 'Structured curriculum for your objectives'
              },
              {
                icon: '🎭',
                title: 'Performance Prep',
                description: 'Regular recitals and showcases'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-800 p-6 rounded-2xl text-center border border-gray-700"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-display font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gold-600 to-gold-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
              Ready to Begin?
            </h2>
            <p className="text-xl text-gray-800 mb-8">
              Choose your instrument and start your musical journey today
            </p>
            <Button to="/contact" variant="dark">
              Book Your First Lesson
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Courses;
