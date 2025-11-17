import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';

const Home = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const courses = [
    {
      title: 'Guitar',
      description: 'Master acoustic and electric guitar with expert instructors',
      icon: '🎸'
    },
    {
      title: 'Piano',
      description: 'Learn classical and contemporary piano techniques',
      icon: '🎹'
    },
    {
      title: 'Vocal',
      description: 'Develop your voice with professional vocal training',
      icon: '🎤'
    },
    {
      title: 'Music Production',
      description: 'Create professional music with modern production tools',
      icon: '🎧',
      badge: 'Coming Soon'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      course: 'Piano Student',
      text: 'RONEL transformed my musical journey. The instructors are world-class and truly care about your progress.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      course: 'Guitar Student',
      text: 'Best music school in the area! The flexible scheduling and professional environment make learning enjoyable.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      course: 'Vocal Student',
      text: 'I\'ve grown so much as a vocalist. The personalized attention and expert guidance are unmatched.',
      rating: 5
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
              Unlock Your
              <span className="block text-gradient">Musical Talent</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Professional music education in guitar, piano, vocals, and production. 
              Learn from expert instructors in a world-class environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button to="/contact">Book a Class</Button>
              <Button to="/courses" variant="secondary">Explore Courses</Button>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-gold-400"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* What We Teach Section */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-display font-bold mb-4">
              What We <span className="text-gradient">Teach</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-gray-400 max-w-2xl mx-auto">
              Comprehensive music education across multiple instruments and disciplines
            </motion.p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {courses.map((course, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="bg-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-gold-500 transition-all duration-300 relative"
              >
                {course.badge && (
                  <span className="absolute top-4 right-4 bg-gold-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                    {course.badge}
                  </span>
                )}
                <div className="text-6xl mb-4">{course.icon}</div>
                <h3 className="text-2xl font-display font-bold mb-3">{course.title}</h3>
                <p className="text-gray-400">{course.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Learning Options Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-display font-bold mb-4">
              Flexible <span className="text-gradient">Learning Options</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-gray-400 max-w-2xl mx-auto">
              Choose the learning style that fits your lifestyle
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gray-800 p-8 rounded-2xl border-2 border-gold-500"
            >
              <div className="text-4xl mb-4">🏫</div>
              <h3 className="text-2xl font-display font-bold mb-3">In-School Lessons</h3>
              <p className="text-gray-400 mb-4">
                Learn in our state-of-the-art facilities with professional equipment and a creative atmosphere.
              </p>
              <span className="inline-block bg-green-500 text-white text-sm font-bold px-4 py-2 rounded-full">
                Available Now
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gray-800 p-8 rounded-2xl border border-gray-700"
            >
              <div className="text-4xl mb-4">🏠</div>
              <h3 className="text-2xl font-display font-bold mb-3">Home-to-Home</h3>
              <p className="text-gray-400 mb-4">
                Private lessons in the comfort of your home with our expert instructors coming to you.
              </p>
              <span className="inline-block bg-gold-500 text-gray-900 text-sm font-bold px-4 py-2 rounded-full">
                Launching in 1-2 Months
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gray-800 p-8 rounded-2xl border border-gray-700"
            >
              <div className="text-4xl mb-4">💻</div>
              <h3 className="text-2xl font-display font-bold mb-3">Online Lessons</h3>
              <p className="text-gray-400 mb-4">
                Learn from anywhere with live online sessions and flexible scheduling options.
              </p>
              <span className="inline-block bg-gold-500 text-gray-900 text-sm font-bold px-4 py-2 rounded-full">
                Coming Soon
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-display font-bold mb-4">
              Student <span className="text-gradient">Success Stories</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-gray-400 max-w-2xl mx-auto">
              Hear from our talented students about their journey
            </motion.p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-gray-900 p-8 rounded-2xl border border-gray-700"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-gold-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-gold-400">{testimonial.course}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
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
              Ready to Start Your Musical Journey?
            </h2>
            <p className="text-xl text-gray-800 mb-8">
              Join hundreds of students who have transformed their musical abilities with RONEL
            </p>
            <Button to="/contact" variant="dark">
              Book Your First Class Today
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
