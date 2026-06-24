import { motion } from 'framer-motion'
import { FiMapPin, FiStar } from 'react-icons/fi'
import { FaQuoteLeft } from 'react-icons/fa'
import SectionHeader from './SectionHeader'

const testimonials = [
  {
    name: 'Ravi Kumar',
    location: 'Hyderabad, Telangana',
    review: 'Excellent project execution, quality workmanship, and timely delivery.',
  },
  {
    name: 'S. Reddy',
    location: 'Warangal, Telangana',
    review: 'Professional approach and outstanding construction quality.',
  },
  {
    name: 'P. Srinivas',
    location: 'Bhongir, Telangana',
    review: 'Reliable team with strong technical expertise and commitment.',
  },
]

function TestimonialsSection() {
  return (
    <section className="testimonials-section">
      <div className="container">
        <SectionHeader
          eyebrow="Client Testimonials"
          title="What Our Clients Say"
          text="Trusted by clients across civil construction, infrastructure development, and engineering projects."
        />

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <motion.article
              className="testimonial-card"
              key={testimonial.name}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: index * 0.1, ease: 'easeOut' }}
              whileHover={{ y: -8 }}
            >
              <div className="testimonial-card-top">
                <span className="testimonial-quote" aria-hidden="true">
                  <FaQuoteLeft />
                </span>
                <div className="star-row" aria-label="5 star rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FiStar key={star} />
                  ))}
                </div>
              </div>

              <p>"{testimonial.review}"</p>

              <div className="testimonial-client">
                <strong>{testimonial.name}</strong>
                <span>
                  <FiMapPin /> {testimonial.location}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
