'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Check, Star, TrendingUp, Award, Target, Zap, BarChart3 } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const CoporaLandingPage: React.FC = () => {
  const [isVisible, setIsVisible] = useState<Record<string, boolean>>({});
  const [counts, setCounts] = useState({ businesses: 0, satisfaction: 0, revenue: 0 });
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Testimonials data
  const testimonials = [
    {
      name: 'Sofia Grant',
      role: 'Director of Strategy',
      content: 'The consultants helped us shape a sustainable HR strategy that emphasized performance, retention, and employee well-being. Within three months, we saw a 35% boost in sales performance and streamlined several underperforming areas of our operation.',
      rating: 5,
      photo: 'https://plus.unsplash.com/premium_photo-1681493353999-a3eea8b95e1d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      name: 'Michael Chen',
      role: 'CEO of TechStart',
      content: 'Their strategic guidance transformed our business model completely. We went from struggling startup to market leader in 18 months. The ROI exceeded our expectations by 200%.',
      rating: 5,
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face&auto=format'
    },
    {
      name: 'Sarah Williams',
      role: 'Operations Director',
      content: 'The process optimization recommendations were game-changing. Our operational efficiency improved by 40% and customer satisfaction scores hit an all-time high.',
      rating: 5,
      photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face&auto=format'
    }
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Navigation functions for testimonials
  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };
  const clientLogos = [
    { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
    { name: 'Google', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
    { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
    { name: 'Apple', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
    { name: 'Tesla', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg' },
    { name: 'Meta', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg' },
    { name: 'Netflix', logo: 'https://upload.wikimedia.org/wikipedia/commons/6/69/Netflix_logo.svg' }
  ];

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({
              ...prev,
              [entry.target.id]: true,
            }));

            if (entry.target.id === 'stats') {
              animateCounters();
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-animate]').forEach((el) => {
      if (observerRef.current) {
        observerRef.current.observe(el);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const animateCounters = () => {
    const duration = 2000;
    const steps = 60;
    const increment = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounts({
        businesses: Math.floor(260 * progress),
        satisfaction: Math.floor(95 * progress),
        revenue: Math.floor(150 * progress)
      });

      if (step >= steps) clearInterval(timer);
    }, increment);
  };

  return (
    <div className="bg-gray-50 font-sans overflow-x-hidden">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-100/50 via-transparent to-gray-100/50"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-gray-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gray-200/30 rounded-full blur-3xl animate-pulse delay-700"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div
            id="hero-heading"
            data-animate
            className={`text-center mb-12 transition-all duration-1200 transform ${isVisible['hero-heading'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
              }`}
          >
            <div className="inline-block mb-6">
              <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-lg border">
                <Award className="w-5 h-5 text-gray-600" />
                <span className="text-black font-semibold">Firm of the Year 2025</span>
              </div>
            </div>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-black mb-6 leading-tight">
              Driving Business Growth<br />
              Through Expert Strategy
            </h1>
            <p className="text-xl md:text-2xl text-black/70 max-w-4xl mx-auto mb-10 leading-relaxed">
              Unlock your company&apos;s full potential with expert guidance, tailored solutions,
              and proven results from our seasoned consultants driving measurable ROI and sustainable growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="group bg-black text-white px-10 py-5 rounded-full text-lg font-semibold transition-all duration-500 hover:scale-110 hover:shadow-2xl flex items-center gap-2 cursor-pointer">
                See All Case Studies
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
              <button className="bg-white text-black px-10 py-5 rounded-full text-lg font-semibold hover:bg-gray-200 transition-all duration-300 hover:scale-105 border border-gray-50 hover:border-gray-100">
                Watch Our Story
              </button>
            </div>
          </div>


        </div>
      </section>

      {/* Client Logos */}
      <section
        id="clients"
        data-animate
        className={`py-20 bg-white overflow-hidden transition-all duration-1200 ${isVisible['clients'] ? 'opacity-100' : 'opacity-0'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-black mb-12 text-lg font-medium">Trusted by industry leaders worldwide</p>
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll">
              {[...clientLogos, ...clientLogos].map((client, index) => (
                <div
                  key={`${client.name}-${index}`}
                  className="shrink-0 w-36 h-16 mx-8 flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <Image 
                    src={client.logo} 
                    alt={client.name}
                    width={48}
                    height={48}
                    className="h-12 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div
            id="services-header"
            data-animate
            className={`text-center mb-20 transition-all duration-1200 ${isVisible['services-header'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
              }`}
          >
            <div className="inline-block mb-4">
              <span className="text-gray-600 font-bold text-sm tracking-widest uppercase">What We Offer</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-black mb-6">Our Core Consulting Services</h2>
            <p className="text-black max-w-3xl mx-auto text-xl leading-relaxed">
              We provide tailored consulting solutions to help businesses overcome challenges,
              seize opportunities, and achieve sustainable growth with data-driven strategies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Business Strategy', desc: 'Strategic planning and execution for long-term success', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&crop=center' },
              { title: 'Process Optimization', desc: 'Streamline operations and boost efficiency', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop&crop=center' },
              { title: 'Financial Advisory', desc: 'Expert financial planning and investment guidance', image: 'https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
              { title: 'Market Research', desc: 'Data-driven insights for informed decisions', image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop&crop=center' }
            ].map((service, index) => (
              <div
                key={service.title}
                id={`service-${index}`}
                data-animate
                className={`group relative overflow-hidden rounded-3xl aspect-[3/4] hover:shadow-2xl transition-all duration-700 ${isVisible[`service-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
                  }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="absolute inset-0">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                </div>

                <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-white text-2xl font-bold mb-2 drop-shadow-lg">{service.title}</h3>
                  <p className="text-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 text-sm drop-shadow">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" data-animate className="py-24 px-6 bg-gray-50 relative overflow-hidden">

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { label: 'Business Transformed', value: counts.businesses, suffix: '+', desc: 'Companies achieving their goals' },
              { label: 'Client Satisfaction Rate', value: counts.satisfaction, suffix: '%', desc: 'Trusted and recommended' },
              { label: 'Revenue Growth Generated', value: counts.revenue, suffix: 'M', prefix: '$', desc: 'In measurable financial impact' }
            ].map((stat, index) => (
              <div
                key={stat.label}
                id={`stat-${index}`}
                data-animate
                className={`text-center transition-all duration-1200 transform ${isVisible[`stat-${index}`] ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                  }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="mb-4">
                  <h3 className="text-6xl md:text-7xl font-bold text-black mb-2">
                    {stat.prefix}{stat.value}{stat.suffix}
                  </h3>
                  <p className="text-black font-semibold text-lg mb-2">{stat.label}</p>
                  <p className="text-black text-sm">{stat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div
            id="why-header"
            data-animate
            className={`text-center mb-16 transition-all duration-1200 ${isVisible['why-header'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
              }`}
          >
            <h2 className="text-5xl md:text-6xl font-bold text-black mb-6">Why Choose Consult</h2>
            <p className="text-black max-w-2xl mx-auto text-xl">
              We combine deep industry expertise with innovative strategies to deliver exceptional results
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Proven Track Record', desc: 'Over a decade of delivering measurable results across industries worldwide' },
              { title: 'Expert Team', desc: 'Seasoned consultants with Fortune 500 experience and industry certifications' },
              { title: 'Tailored Solutions', desc: 'Custom strategies designed specifically for your unique business challenges' },
              { title: 'Data-Driven Approach', desc: 'Leveraging advanced analytics and market intelligence for informed decisions' },
              { title: 'End-to-End Support', desc: 'From strategy development to implementation and ongoing optimization' },
              { title: 'Transparent Process', desc: 'Clear communication, regular updates, and full visibility into our methodologies' }
            ].map((item, i) => (
              <div
                key={i}
                id={`why-${i}`}
                data-animate
                className={`bg-gray-50 p-8 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-500 group ${isVisible[`why-${i}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-14 h-14 bg-gray-200 rounded-xl flex items-center justify-center mb-6 group-hover:bg-gray-800 group-hover:scale-110 transition-all duration-500">
                  <Check className="w-7 h-7 text-gray-600 group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="text-2xl font-bold text-black mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div
              id="about-content"
              data-animate
              className={`transition-all duration-1200 ${isVisible['about-content'] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'
                }`}
            >
              <span className="text-gray-600 font-bold text-sm tracking-widest uppercase">About Consult</span>
              <h2 className="text-5xl md:text-6xl font-bold text-black mb-6 mt-4">
                Driven by Insight.<br />Focused on Results.
              </h2>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                We provide tailored consulting solutions to help businesses overcome challenges,
                seize opportunities, and achieve sustainable growth through innovative strategies.
              </p>
              <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                Our team of expert consultants brings decades of combined experience across multiple
                industries, ensuring you receive world-class guidance backed by proven methodologies.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="group bg-gray-800 text-white px-8 py-4 rounded-full hover:bg-black transition-all duration-500 hover:scale-105 font-semibold flex items-center justify-center gap-2">
                  More About Us
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </button>
                <button className="bg-white text-black px-8 py-4 rounded-full hover:bg-gray-50 transition-all duration-300 font-semibold border-2 border-gray-200">
                  Download Brochure
                </button>
              </div>
            </div>
            <div
              id="about-image"
              data-animate
              className={`transition-all duration-1200 delay-300 ${isVisible['about-image'] ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'
                }`}
            >
              <div className="aspect-square bg-gradient-to-br from-gray-200 to-gray-100 rounded-3xl relative overflow-hidden group">
                <Image
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=800&fit=crop&crop=center"
                  alt="Business consulting team meeting"
                  width={800}
                  height={800}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div
            id="work-header"
            data-animate
            className={`text-center mb-20 transition-all duration-1200 ${isVisible['work-header'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
              }`}
          >
            <span className="text-gray-600 font-bold text-sm tracking-widest uppercase">How We Work</span>
            <h2 className="text-5xl md:text-6xl font-bold text-black mt-4 mb-6">Smart Steps to Business Growth</h2>
            <p className="text-black max-w-3xl mx-auto text-xl leading-relaxed">
              We follow a strategic four-step approach designed to drive measurable results and sustainable success
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { title: 'Understand', desc: 'Deep discovery through research and analysis to uncover insights that shape every strategy we build', icon: Target },
              { title: 'Strategize', desc: 'Transform ideas into action with smart planning tools, real-time collaboration, and data-driven insights', icon: BarChart3 },
              { title: 'Execute', desc: 'Streamline workflows and implement solutions with focus on progress, safety, and speed to market', icon: Zap },
              { title: 'Optimize', desc: 'Continuous improvement through monitoring, analysis, and refinement to maximize long-term results', icon: TrendingUp }
            ].map((step, index) => (
              <div
                key={step.title}
                id={`step-${index}`}
                data-animate
                className={`relative bg-gray-50 p-8 rounded-3xl hover:bg-white hover:shadow-2xl transition-all duration-700 border border-transparent hover:border-gray-100 group ${isVisible[`step-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
                  }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-xl group-hover:scale-110 transition-transform duration-500">
                  {index + 1}
                </div>
                <div className="w-16 h-16 bg-gray-200 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gray-800 group-hover:scale-110 transition-all duration-500">
                  <step.icon className="w-8 h-8 text-gray-600 group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="text-2xl font-bold text-black mb-4">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div
            id="testimonial-header"
            data-animate
            className={`text-center mb-16 transition-all duration-1200 ${isVisible['testimonial-header'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
              }`}
          >
            <span className="text-gray-600 font-bold text-sm tracking-widest uppercase">Testimonials</span>
            <h2 className="text-5xl md:text-6xl font-bold text-black mt-4">What Our Clients Say</h2>
          </div>

          <div className="relative max-w-4xl mx-auto flex items-center justify-center">
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 w-12 h-12 bg-white rounded-full shadow-lg items-center justify-center hover:bg-gray-100 transition-all duration-300 hover:scale-110 group z-10 hidden sm:flex"
              aria-label="Previous testimonial"
            >
              <ArrowRight className="w-5 h-5 text-gray-600 rotate-180 group-hover:text-black transition-colors duration-300" />
            </button>
            
            <div
              id="testimonial-card"
              data-animate
              className={`bg-white p-8 max-w-2xl rounded-3xl shadow-xl border-2 border-gray-200 transition-all duration-1200 ${isVisible['testimonial-card'] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
            >
              <div className="flex gap-2 mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />)}
              </div>
              <p className="text-lg text-black mb-8 leading-relaxed italic">
                &quot;{testimonials[currentTestimonial].content}&quot;
              </p>
              <div className="flex items-center gap-4">
                <Image 
                  src={testimonials[currentTestimonial].photo} 
                  alt={testimonials[currentTestimonial].name}
                  width={64}
                  height={64}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <p className="font-bold text-black text-lg">{testimonials[currentTestimonial].name}</p>
                  <p className="text-gray-600">{testimonials[currentTestimonial].role}</p>
                </div>
              </div>
            </div>

            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 w-12 h-12 bg-white rounded-full shadow-lg items-center justify-center hover:bg-gray-100 transition-all duration-300 hover:scale-110 group z-10 hidden sm:flex"
              aria-label="Next testimonial"
            >
              <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-black transition-colors duration-300" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentTestimonial ? 'bg-black w-8' : 'bg-gray-300 hover:bg-gray-400'}`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div
            id="industries-header"
            data-animate
            className={`text-center mb-16 transition-all duration-1200 ${isVisible['industries-header'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
              }`}
          >
            <span className="text-gray-600 font-bold text-sm tracking-widest uppercase">Industries We Serve</span>
            <h2 className="text-5xl md:text-6xl font-bold text-black mt-4 mb-6">Expertise Across Multiple Sectors</h2>
            <p className="text-black max-w-2xl mx-auto text-xl">
              Our consultants bring deep industry knowledge and specialized expertise
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { name: 'Technology', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=500&fit=crop&crop=center' },
              { name: 'Healthcare', image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=400&h=500&fit=crop&crop=center' },
              { name: 'Finance', image: 'https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
              { name: 'Retail', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=500&fit=crop&crop=center' },
              { name: 'Manufacturing', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
              { name: 'Real Estate', image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=500&fit=crop&crop=center' }
            ].map((industry, i) => (
              <div
                key={industry.name}
                id={`industry-${i}`}
                data-animate
                className={`group relative overflow-hidden rounded-3xl aspect-[3/4] hover:shadow-2xl transition-all duration-700 ${isVisible[`industry-${i}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="absolute inset-0">
                  <Image
                    src={industry.image}
                    alt={industry.name}
                    width={400}
                    height={500}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                </div>
                <div className="absolute bottom-6 left-3 right-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-white text-xl font-bold drop-shadow-lg">{industry.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="cta"
        data-animate
        className={`py-24 px-6 bg-gray-50 relative overflow-hidden transition-all duration-1200 ${isVisible['cta'] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold text-black mb-8 leading-tight">
            Let&apos;s Build Something That Moves Your Business Forward
          </h2>
          <p className="text-black text-xl mb-10 max-w-3xl mx-auto">
            Schedule a free consultation with our expert team and discover how we can accelerate your growth
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group bg-black text-white px-10 py-5 rounded-full text-lg font-bold transition-all duration-500 hover:scale-110 hover:shadow-2xl flex items-center justify-center gap-2">
              Get Started Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
            </button>
            <button className=" text-black px-10 py-5 rounded-full text-lg font-bold border border-gray-100 bg-gray-100 hover:bg-gray-200 hover:text-black transition-all duration-300">
              Schedule a Call
            </button>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div
            id="blog-header"
            data-animate
            className={`text-center mb-16 transition-all duration-1200 ${isVisible['blog-header'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
              }`}
          >
            <span className="text-gray-600 font-bold text-sm tracking-widest uppercase">Our Blog</span>
            <h2 className="text-5xl md:text-6xl font-bold text-black mt-4 mb-6">Insights and Ideas</h2>
            <p className="text-black max-w-2xl mx-auto text-xl">
              Fresh perspectives on business growth, innovation, leadership, and operational efficiency
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { category: 'Strategy', title: 'Why Your Company Needs a Strategic Roadmap in 2025', date: 'June 20, 2025', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop&crop=center' },
              { category: 'Planning', title: 'From Goals to KPIs: Turning Vision into Measurable Success', date: 'June 18, 2025', image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=250&fit=crop&crop=center' },
              { category: 'Growth', title: '5 Growth Strategies Every Modern Business Should Know', date: 'June 15, 2025', image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=250&fit=crop&crop=center' }
            ].map((post, i) => (
              <div
                key={i}
                id={`blog-${i}`}
                data-animate
                className={`group bg-gray-50 rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-700 cursor-pointer ${isVisible[`blog-${i}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
                  }`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    width={400}
                    height={250}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-gray-600 font-bold text-sm">{post.category}</span>
                    <span className="text-gray-500 text-sm">{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-black mb-4 group-hover:text-gray-800 transition-colors duration-300">{post.title}</h3>
                  <div className="flex items-center gap-2 text-gray-600 font-semibold group-hover:gap-4 transition-all duration-300">
                    Read More
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div
            id="faq-header"
            data-animate
            className={`text-center mb-16 transition-all duration-1200 ${isVisible['faq-header'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
              }`}
          >
            <span className="text-gray-600 font-bold text-sm tracking-widest uppercase">FAQ</span>
            <h2 className="text-5xl md:text-6xl font-bold text-black mt-4 mb-6">Frequently Asked Questions</h2>
            <p className="text-gray-600 text-xl">
              Everything you need to know about our consulting services
            </p>
          </div>

          <div className="space-y-4">
            {[
              { q: 'What industries do you specialize in?', a: 'We work across multiple sectors including technology, healthcare, finance, retail, manufacturing, and real estate with specialized expertise in each.' },
              { q: 'How long does a typical engagement last?', a: 'Engagements vary from 3-6 months for focused projects to 12+ months for comprehensive transformation initiatives, depending on your specific needs.' },
              { q: 'What is your pricing structure?', a: 'We offer flexible pricing models including project-based, retainer, and value-based arrangements tailored to deliver maximum ROI for your investment.' },
              { q: 'Do you provide ongoing support?', a: 'Yes, we offer continuous optimization and support packages to ensure long-term success and help you adapt to changing market conditions.' }
            ].map((faq, i) => (
              <div
                key={i}
                id={`faq-${i}`}
                data-animate
                className={`bg-white p-6 rounded-2xl hover:shadow-lg transition-all duration-500 ${isVisible[`faq-${i}`] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
                  }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <h3 className="text-xl font-bold text-black mb-3">{faq.q}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CoporaLandingPage;