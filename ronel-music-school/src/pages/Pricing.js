import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const pricingPlans = [
    {
      name: 'In-School Lessons',
      description: 'Learn in our professional studio environment',
      icon: '🏫',
      available: true,
      popular: true,
      features: [
        'State-of-the-art facilities',
        'Professional equipment',
        'Acoustically treated rooms',
        'Access to practice rooms',
        'Performance opportunities',
        'Free parking'
      ],
      pricing: {
        monthly: {
          '30min': 120,
          '45min': 160,
          '60min': 200
        },
        perLesson: {
          '30min': 35,
          '45min': 45,
          '60min': 55
        }
      }
    },
    {
      name: 'Home-to-Home',
      description: 'Private lessons in the comfort of your home',
      icon: '🏠',
      available: false,
      comingSoon: '1-2 Months',
      features: [
        'Instructor comes to you',
        'Learn in familiar environment',
        'No travel time',
        'Flexible scheduling',
        'Same expert instruction',
        'Personalized attention'
      ],
      pricing: {
        monthly: {
          '30min': 160,
          '45min': 200,
          '60min': 240
        },
        perLesson: {
          '30min': 45,
          '45min': 55,
          '60min': 65
        }
      }
    },
    {
      name: 'Online Lessons',
      description: 'Learn from anywhere with live video instruction',
      icon: '💻',
      available: false,
      comingSoon: 'Soon',
      features: [
        'Live video sessions',
        'Learn from anywhere',
        'Flexible scheduling',
        'Recorded sessions available',
        'Digital learning materials',
        'Same quality instruction'
      ],
      pricing: {
        monthly: {
          '30min': 100,
          '45min': 140,
          '60min': 180
        },
        perLesson: {
          '30min': 30,
          '45min': 40,
          '60min': 50
        }
      }
    }
  ];

  const addOns = [
    {
      name: 'Group Lessons',
      description: '2-4 students per class',
      price: '25% discount per student'
    },
    {
      name: 'Family Package',
      description: '2+ family members',
      price: '15% discount'
    },
    {
      name: 'Intensive Program',
      description: '2+ lessons per week',
      price: '10% discount'
    },
    {
      name: 'Trial Lesson',
      description: 'First lesson only',
      price: '$20 (30 min)'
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
              Simple, <span className="text-gradient">Transparent Pricing</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Choose the plan that fits your schedule and budget
            </p>

            {/* Billing Toggle */}
            <div className="inline-flex bg-gray-800 rounded-full p-1">
              <button
                onClick={() => setBillingCycle('perLesson')}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  billingCycle === 'perLesson'
                    ? 'bg-gold-500 text-gray-900'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Per Lesson
              </button>
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-gold-500 text-gray-900'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Monthly (Save 15%)
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`bg-gray-900 rounded-2xl overflow-hidden ${
                  plan.popular
                    ? 'border-2 border-gold-500 relative'
                    : 'border border-gray-700'
                }`}
              >
                {plan.popular && (
                  <div className="bg-gold-500 text-gray-900 text-center py-2 font-semibold text-sm">
                    MOST POPULAR
                  </div>
                )}

                <div className="p-8">
                  {/* Header */}
                  <div className="text-center mb-6">
                    <div className="text-6xl mb-4">{plan.icon}</div>
                    <h3 className="text-2xl font-display font-bold mb-2">{plan.name}</h3>
                    <p className="text-gray-400">{plan.description}</p>
                  </div>

                  {/* Status */}
                  <div className="text-center mb-6">
                    {plan.available ? (
                      <span className="inline-block bg-green-500 text-white px-4 py-2 rounded-full font-semibold text-sm">
                        Available Now
                      </span>
                    ) : (
                      <span className="inline-block bg-gold-500 text-gray-900 px-4 py-2 rounded-full font-semibold text-sm">
                        Coming in {plan.comingSoon}
                      </span>
                    )}
                  </div>

                  {/* Pricing */}
                  <div className="mb-6 space-y-3">
                    {Object.entries(plan.pricing[billingCycle]).map(([duration, price]) => (
                      <div
                        key={duration}
                        className="flex justify-between items-center bg-gray-800 p-3 rounded-lg"
                      >
                        <span className="text-gray-300">{duration} lessons</span>
                        <span className="text-gold-400 font-bold text-lg">
                          ${price}
                          {billingCycle === 'monthly' && '/mo'}
                        </span>
                      </div>
                    ))}
                  </div>

                  {billingCycle === 'monthly' && (
                    <p className="text-sm text-gray-500 text-center mb-6">
                      4 lessons per month • Weekly sessions
                    </p>
                  )}

                  {/* Features */}
                  <div className="mb-8">
                    <h4 className="font-semibold mb-4 text-gold-400">What's Included:</h4>
                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <svg
                            className="w-5 h-5 text-gold-400 mr-3 mt-0.5 flex-shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  {plan.available ? (
                    <Button to="/contact" className="w-full">
                      Book Now
                    </Button>
                  ) : (
                    <Button to="/contact" variant="secondary" className="w-full">
                      Join Waitlist
                    </Button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Special <span className="text-gradient">Offers</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Save more with our discounts and packages
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addOns.map((addon, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-gold-500 transition-all duration-300"
              >
                <h3 className="text-xl font-display font-bold mb-2">{addon.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{addon.description}</p>
                <p className="text-gold-400 font-bold text-lg">{addon.price}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Pricing <span className="text-gradient">FAQs</span>
            </h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                question: 'What payment methods do you accept?',
                answer: 'We accept all major credit cards, debit cards, bank transfers, and cash payments.'
              },
              {
                question: 'Can I switch between lesson durations?',
                answer: 'Yes! You can adjust your lesson duration at any time. Just let us know before your next billing cycle.'
              },
              {
                question: 'What is your cancellation policy?',
                answer: 'We require 24 hours notice for cancellations. Lessons cancelled with proper notice can be rescheduled.'
              },
              {
                question: 'Do you offer refunds?',
                answer: 'Monthly packages are non-refundable, but unused lessons can be credited toward future sessions.'
              },
              {
                question: 'Are materials included in the price?',
                answer: 'Basic learning materials are included. Some specialized books or equipment may require additional purchase.'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-900 p-6 rounded-2xl border border-gray-700"
              >
                <h3 className="text-lg font-display font-bold mb-2">{faq.question}</h3>
                <p className="text-gray-400">{faq.answer}</p>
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
              Start with a Trial Lesson
            </h2>
            <p className="text-xl text-gray-800 mb-8">
              Try your first 30-minute lesson for just $20
            </p>
            <Button to="/contact" variant="dark">
              Book Trial Lesson
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
