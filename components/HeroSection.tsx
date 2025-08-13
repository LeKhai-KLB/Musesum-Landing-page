"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight, Calendar, MapPin, Clock, Play } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface Slide {
  id: string;
  title: string;
  description: string;
  image: string;
  isEvent?: boolean;
  date?: string;
  location?: string;
}

export default function HeroSection() {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Mock events data - in real app, this would come from API
  const events = [
    {
      id: 'event-1',
      title: 'Special Exhibition: Ancient Civilizations',
      description: 'Experience artifacts from Egyptian, Greek, and Roman civilizations in our most comprehensive exhibition yet.',
      image: 'https://images.pexels.com/photos/4792478/pexels-photo-4792478.jpeg',
      isEvent: true,
      date: '2024-01-15',
      location: 'Hall A'
    }
  ];

  const defaultSlides = [
    {
      id: 'intro',
      title: t('hero.intro.title'),
      description: t('hero.intro.description'),
      image: 'https://images.pexels.com/photos/1164675/pexels-photo-1164675.jpeg'
    },
    {
      id: 'artifacts',
      title: t('hero.artifacts.title'),
      description: t('hero.artifacts.description'),
      image: 'https://images.pexels.com/photos/1537008/pexels-photo-1537008.jpeg'
    },
    {
      id: 'monuments',
      title: t('hero.monuments.title'),
      description: t('hero.monuments.description'),
      image: 'https://images.pexels.com/photos/161901/paris-sunset-france-monument-161901.jpeg'
    },
    {
      id: 'heritage',
      title: t('hero.heritage.title'),
      description: t('hero.heritage.description'),
      image: 'https://images.pexels.com/photos/2363807/pexels-photo-2363807.jpeg'
    }
  ];

  const slides = events.length > 0 ? [...events, ...defaultSlides] : defaultSlides;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    const scheduleNext = () => {
      timeoutId = setTimeout(() => {
        nextSlide();
        scheduleNext();
      }, 6000);
    };
    
    scheduleNext();
    
    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [slides.length]);

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[6000ms] ease-out"
            style={{ 
              backgroundImage: `url(${slide.image})`,
              transform: index === currentSlide ? 'scale(1.05)' : 'scale(1)'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
          
          <div className="relative h-full flex items-center">
            <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
              <div className="max-w-4xl text-white space-y-8">
                {slide.isEvent && (
                  <div className="flex flex-wrap items-center gap-4 mb-6">
                    <Badge className="bg-red-600 text-white px-4 py-2 text-sm font-medium">
                      <Calendar className="w-4 h-4 mr-2" />
                      {t('hero.event.title')}
                    </Badge>
                    <div className="flex items-center gap-2 text-red-300">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{slide.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-red-300">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">Jan 15, 2024</span>
                    </div>
                  </div>
                )}
                
                <div className={`transform transition-all duration-1000 delay-300 ${
                  index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}>
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                    {slide.title}
                  </h1>
                  
                  <p className="text-lg md:text-xl lg:text-2xl text-gray-200 leading-relaxed max-w-3xl mb-8">
                    {slide.description}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      size="lg" 
                      className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    >
                      <Play className="w-5 h-5 mr-2" />
                      {t('hero.learnMore')}
                    </Button>
                    <Button 
                      size="lg" 
                      variant="outline" 
                      className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg font-semibold backdrop-blur-sm transition-all duration-300 transform hover:scale-105"
                    >
                      {t('hero.visitNow')}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 lg:left-8 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-4 rounded-full transition-all duration-300 hover:scale-110 z-10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 lg:right-8 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-4 rounded-full transition-all duration-300 hover:scale-110 z-10"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 text-white/70 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <span className="text-sm font-medium">Scroll</span>
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
}