"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Search, X, Building2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSelector from './LanguageSelector';

export default function Header() {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navigationItems = [
    { label: t('header.home'), href: '#home' },
    { label: t('header.exhibitions'), href: '#exhibitions' },
    { label: t('header.collections'), href: '#collections' },
    { label: t('header.visit'), href: '#visit' },
    { label: t('header.about'), href: '#about' },
    { label: t('header.contact'), href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg transition-colors ${
              isScrolled ? 'bg-red-600' : 'bg-white/20 backdrop-blur-sm'
            }`}>
              <Building2 className={`w-6 h-6 lg:w-8 lg:h-8 ${
                isScrolled ? 'text-white' : 'text-white'
              }`} />
            </div>
            <div>
              <h1 className={`text-xl lg:text-2xl font-bold transition-colors ${
                isScrolled ? 'text-gray-900' : 'text-white'
              }`}>
                Museum
              </h1>
              <p className={`text-xs lg:text-sm transition-colors ${
                isScrolled ? 'text-gray-600' : 'text-white/80'
              }`}>
                Cultural Heritage
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`font-medium transition-colors hover:text-red-600 ${
                  isScrolled ? 'text-gray-700' : 'text-white hover:text-red-300'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Search */}
            <div className="relative">
              {isSearchOpen ? (
                <div className="flex items-center gap-2">
                  <Input
                    placeholder={t('header.search')}
                    className="w-64 bg-white/90 backdrop-blur-sm border-gray-300"
                    autoFocus
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsSearchOpen(false)}
                    className={isScrolled ? 'text-gray-700' : 'text-white'}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsSearchOpen(true)}
                  className={`${isScrolled ? 'text-gray-700 hover:text-red-600' : 'text-white hover:text-red-300'}`}
                >
                  <Search className="w-5 h-5" />
                </Button>
              )}
            </div>

            <LanguageSelector />

            <Button 
              className="bg-red-600 hover:bg-red-700 text-white px-6"
              size="sm"
            >
              {t('hero.visitNow')}
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="lg:hidden flex items-center gap-2">
            <LanguageSelector />
            
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`${isScrolled ? 'text-gray-700' : 'text-white'}`}
                >
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-white">
                <div className="flex flex-col h-full">
                  {/* Mobile Logo */}
                  <div className="flex items-center gap-3 pb-6 border-b">
                    <div className="p-2 bg-red-600 rounded-lg">
                      <Building2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Museum</h2>
                      <p className="text-sm text-gray-600">Cultural Heritage</p>
                    </div>
                  </div>

                  {/* Mobile Search */}
                  <div className="py-6 border-b">
                    <Input
                      placeholder={t('header.search')}
                      className="w-full"
                    />
                  </div>

                  {/* Mobile Navigation */}
                  <nav className="flex-1 py-6">
                    <ul className="space-y-4">
                      {navigationItems.map((item) => (
                        <li key={item.label}>
                          <a
                            href={item.href}
                            className="block py-3 px-4 text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  {/* Mobile CTA */}
                  <div className="pt-6 border-t">
                    <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                      {t('hero.visitNow')}
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}