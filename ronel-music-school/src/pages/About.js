import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';

const About = () => {
  const values = [
    {
      title: 'Excellence',
      description: 'We maintain the highest standards in music education and instruction',
      icon: '⭐'
    },
    {
      title: 'Passion',
      description: 'Our love for music drives everything we do and inspires our students',
      icon: '❤️'
    },
    {
      title: 'Innovation',
      description: 'We embrace modern teaching methods and technology',
      icon: '💡'
    },
    {
      title: 'Community',
      description: 'We foster a supportive environment where musicians grow together',
      icon: '🤝'
    }
  ];

  const reasons = [
    {
      title: 'Expert Instructors',
      description: 'Learn from professional musicians with years of teaching and performance experience'
    },
    {
      title: 'Personalized Learning',
      description: 'Customized lesson plans tailored to your goals, skill level, and musical interests'
    },
    {
      title: 'Flexible Scheduling',
      description: 'Choose from in-school, home-to-home, or online lessons that fit your lifestyle'
    },
    {
      title: 'Modern Facilities',
      description: 'State-of-the-art equipment and acoustically treated rooms for optimal learning'
    },
    {
      title: 'All Skill Levels',
      description: 'From complete beginners to advanced musicians, we have programs for everyone'
    },
    {
      title: 'Performance Opportunities',
      description: 'Regular recitals and showcases to build confidence and stage presence'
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
              About <span className="text-gradient">RONEL</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Where passion meets excellence in music education
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-display font-bold mb-6">
                Our <span className="text-gradient">Story</span>
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  RONEL School of Music was founded with a simple yet powerful vision: to make world-class 
                  music education accessible to everyone, regardless of age or skill level.
                </p>
                <p>
                  What started as a small studio with a handful of students has grown into a thriving 
                  community of musicians, all united by their love for music and dedication to excellence.
                </p>
                <p>
                  Our founder, a professional musician with over 20 years of experience, recognized the 
                  need for a music school that combines traditional teaching methods with modern technology 
                  and flexible learning options.
                </p>
                <p>
                  Today, we're proud to offer comprehensive programs in guitar, piano, vocals, and music 
                  production, with plans to expand our offerings even further.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-gold-500 to-gold-600 p-8 rounded-2xl"
            >
              <div className="bg-gray-900 p-8 rounded-xl">
                <h3 className="text-2xl font-display font-bold mb-6 text-gold-400">Quick Facts</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <span className="text-3xl mr-4">🎓</span>
                    <div>
                      <p className="font-semibold">500+ Students</p>
                      <p className="text-sm text-gray-400">Taught since inception</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-3xl mr-4">👨‍🏫</span>
                    <div>
                      <p className="font-semibold">15+ Expert Instructors</p>
                      <p className="text-sm text-gray-400">Professional musicians</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-3xl mr-4">🎵</span>
                    <div>
                      <p className="font-semibold">4 Disciplines</p>
                      <p className="text-sm text-gray-400">Guitar, Piano, Vocal, Production</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-3xl mr-4">🏆</span>
                    <div>
                      <p className="font-semibold">Award-Winning</p>
                      <p className="text-sm text-gray-400">Best Music School 2024</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gray-800 p-8 rounded-2xl border-2 border-gold-500"
            >
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-3xl font-display font-bold mb-4">Our Mission</h3>
              <p className="text-gray-300">
                To inspire and empower individuals of all ages to discover their musical potential 
                through exceptional instruction, innovative teaching methods, and a supportive learning 
                environment that nurtures creativity and builds confidence.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gray-800 p-8 rounded-2xl border border-gray-700"
            >
              <div className="text-5xl mb-4">🔭</div>
              <h3 className="text-3xl font-display font-bold mb-4">Our Vision</h3>
              <p className="text-gray-300">
                To become the leading music education institution, recognized for excellence in teaching, 
                innovation in learning methods, and our commitment to making quality music education 
                accessible to everyone, everywhere.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Our <span className="text-gradient">Values</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-900 p-6 rounded-2xl text-center border border-gray-700 hover:border-gold-500 transition-all duration-300"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-display font-bold mb-3">{value.title}</h3>
                <p className="text-gray-400 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Why Choose <span className="text-gradient">RONEL</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Discover what makes us the premier choice for music education
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-gold-500 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-display font-bold mb-3">{reason.title}</h3>
                <p className="text-gray-400">{reason.description}</p>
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
              Join Our Musical Community
            </h2>
            <p className="text-xl text-gray-800 mb-8">
              Experience the RONEL difference and unlock your musical potential
            </p>
            <Button to="/contact" variant="dark">
              Get Started Today
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
