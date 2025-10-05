// Removed FloatingNavbar in favor of Magic UI Header
import FullScreenChatbot from '../components/FullScreenChatbot';
import { StickyHeader } from '../components/header-1';
import { Hero } from '../components/hero-1';
import { Pricing } from '../components/pricing-1';
import { Component as FAQ } from '../components/faq-4';
import { Footer } from '../components/footer-1';
import { Companies as CompaniesMarquee } from '../components/social-proof-companies-3';
import { SocialProofTestimonials as TestimonialsMarquee } from '../components/social-proof-testimonials-3';
import { Component as Stats } from '../components/stats-3';
import { FeatureSection } from '../components/feature-2';
import { Component as EmpowerSection } from '../components/feature-6';
import { CallToAction } from '../components/call-to-action-1';
import CalComEmbed from '../components/CalComEmbed';
import { useRef } from 'react';
import { motion } from 'framer-motion';

const AIAgentPage = () => {
  const containerRef = useRef<HTMLElement | null>(null);

  // Smooth scroll behavior
  const sectionVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.21, 0.47, 0.32, 0.98] as any
      }
    }
  };

  return (
    <div ref={containerRef as any} className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <StickyHeader containerRef={containerRef as any} />
      <main className="pt-4">
        <Hero />
        <section id="chat" className="relative container mx-auto px-4 py-16">
          <div className="pointer-events-none absolute inset-0 -z-10 flex items-start justify-center">
            <div className="mt-6 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.35),transparent_65%)] blur-[60px]" />
          </div>
          <div className="max-w-6xl mx-auto">
            <FullScreenChatbot />
          </div>
        </section>
        <CompaniesMarquee />
        <TestimonialsMarquee />
        {/* Our Story */}
        <motion.section 
          id="our-story" 
          className="container mx-auto px-4 py-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
        >
          <div className="mx-auto max-w-5xl text-center">
            <motion.h3 
              className="text-sm font-semibold text-blue-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              OUR STORY
            </motion.h3>
            <motion.h2 
              className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Why Staffly
            </motion.h2>
            <motion.p 
              className="mt-4 text-lg text-slate-700"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              We connect businesses with world-class Filipino talent and deliver comprehensive
              solutions that integrate seamlessly into your operations. Our mission is to help you
              scale faster with dependable A+ operators at a fraction of traditional costs.
            </motion.p>
          </div>
        </motion.section>
        <Stats />
        <FeatureSection />
        <EmpowerSection />
        <Pricing />
        <motion.section 
          id="cal" 
          className="container mx-auto px-4 py-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
        >
          <div className="max-w-6xl mx-auto">
            <CalComEmbed />
          </div>
        </motion.section>
        <FAQ />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default AIAgentPage;


