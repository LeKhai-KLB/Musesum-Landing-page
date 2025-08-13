"use client";

import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'vi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Header
    'header.home': 'Home',
    'header.exhibitions': 'Exhibitions',
    'header.collections': 'Collections',
    'header.visit': 'Visit',
    'header.about': 'About',
    'header.contact': 'Contact',
    'header.search': 'Search...',
    
    // Hero Section
    'hero.event.title': 'Current Events',
    'hero.intro.title': 'Welcome to Our Museum',
    'hero.intro.description': 'Discover centuries of history and culture in our world-class exhibitions',
    'hero.artifacts.title': 'Ancient Artifacts',
    'hero.artifacts.description': 'Explore rare treasures from civilizations across the globe',
    'hero.monuments.title': 'Historic Monuments',
    'hero.monuments.description': 'Journey through architectural marvels and their stories',
    'hero.heritage.title': 'Cultural Heritage',
    'hero.heritage.description': 'Experience living traditions and intangible cultural practices',
    'hero.learnMore': 'Learn More',
    'hero.visitNow': 'Visit Now',
    
    // Exhibition Section
    'exhibition.title': 'Our Exhibitions',
    'exhibition.permanent.title': 'Permanent Exhibition',
    'exhibition.permanent.description': 'Core collections showcasing our region\'s rich history',
    'exhibition.thematic.title': 'Thematic Exhibition',
    'exhibition.thematic.description': 'Rotating displays exploring specific themes and periods',
    'exhibition.3d.title': '3D Virtual Exhibition',
    'exhibition.3d.description': 'Immersive digital experiences and virtual tours',
    
    // News Section
    'news.title': 'Latest News',
    'news.visitingInfo': 'Visiting Information',
    'news.openingHours': 'Opening Hours',
    'news.ticketInfo': 'Ticket Information',
    'news.bookNow': 'Book Now',
    'news.monday': 'Mon - Fri: 9:00 AM - 6:00 PM',
    'news.weekend': 'Sat - Sun: 10:00 AM - 7:00 PM',
    'news.adult': 'Adult: $15',
    'news.student': 'Student: $10',
    'news.child': 'Children under 12: Free',
    
    // Collection Section
    'collection.title': 'Our Collections',
    'collection.artifacts': 'Artifacts',
    'collection.monuments': 'Monuments',
    'collection.heritage': 'Cultural Heritage',
    
    // Media Library
    'media.title': 'Media Gallery',
    
    // Footer
    'footer.quickLinks': 'Quick Links',
    'footer.visit': 'Visit',
    'footer.exhibitions': 'Exhibitions',
    'footer.collections': 'Collections',
    'footer.education': 'Education',
    'footer.contact': 'Contact Us',
    'footer.address': '123 Museum Street, Culture District',
    'footer.phone': '+1 (555) 123-4567',
    'footer.email': 'info@museum.com',
    'footer.followUs': 'Follow Us',
    'footer.rights': '© 2024 Museum. All rights reserved.'
  },
  vi: {
    // Header
    'header.home': 'Trang chủ',
    'header.exhibitions': 'Triển lãm',
    'header.collections': 'Bộ sưu tập',
    'header.visit': 'Tham quan',
    'header.about': 'Giới thiệu',
    'header.contact': 'Liên hệ',
    'header.search': 'Tìm kiếm...',
    
    // Hero Section
    'hero.event.title': 'Sự kiện hiện tại',
    'hero.intro.title': 'Chào mừng đến với Bảo tàng',
    'hero.intro.description': 'Khám phá hàng thế kỷ lịch sử và văn hóa trong các triển lãm đẳng cấp thế giới',
    'hero.artifacts.title': 'Hiện vật cổ đại',
    'hero.artifacts.description': 'Khám phá những báu vật quý hiếm từ các nền văn minh trên toàn cầu',
    'hero.monuments.title': 'Di tích lịch sử',
    'hero.monuments.description': 'Hành trình qua những kỳ quan kiến trúc và câu chuyện của chúng',
    'hero.heritage.title': 'Di sản văn hóa',
    'hero.heritage.description': 'Trải nghiệm truyền thống sống động và văn hóa phi vật thể',
    'hero.learnMore': 'Tìm hiểu thêm',
    'hero.visitNow': 'Đặt vé ngay',
    
    // Exhibition Section
    'exhibition.title': 'Triển lãm của chúng tôi',
    'exhibition.permanent.title': 'Triển lãm thường trực',
    'exhibition.permanent.description': 'Bộ sưu tập cốt lõi thể hiện lịch sử phong phú của khu vực',
    'exhibition.thematic.title': 'Triển lãm chuyên đề',
    'exhibition.thematic.description': 'Trưng bày luân phiên khám phá các chủ đề và thời kỳ cụ thể',
    'exhibition.3d.title': 'Triển lãm ảo 3D',
    'exhibition.3d.description': 'Trải nghiệm kỹ thuật số nhập vai và tour tham quan ảo',
    
    // News Section
    'news.title': 'Tin tức mới nhất',
    'news.visitingInfo': 'Thông tin tham quan',
    'news.openingHours': 'Giờ mở cửa',
    'news.ticketInfo': 'Thông tin vé',
    'news.bookNow': 'Đặt vé ngay',
    'news.monday': 'T2 - T6: 9:00 - 18:00',
    'news.weekend': 'T7 - CN: 10:00 - 19:00',
    'news.adult': 'Người lớn: 350,000đ',
    'news.student': 'Học sinh/Sinh viên: 200,000đ',
    'news.child': 'Trẻ em dưới 12 tuổi: Miễn phí',
    
    // Collection Section
    'collection.title': 'Bộ sưu tập',
    'collection.artifacts': 'Hiện vật',
    'collection.monuments': 'Di tích',
    'collection.heritage': 'Di sản văn hóa',
    
    // Media Library
    'media.title': 'Thư viện hình ảnh',
    
    // Footer
    'footer.quickLinks': 'Liên kết nhanh',
    'footer.visit': 'Tham quan',
    'footer.exhibitions': 'Triển lãm',
    'footer.collections': 'Bộ sưu tập',
    'footer.education': 'Giáo dục',
    'footer.contact': 'Liên hệ',
    'footer.address': '123 Phố Bảo tàng, Khu Văn hóa',
    'footer.phone': '+84 (24) 123-4567',
    'footer.email': 'info@baotang.vn',
    'footer.followUs': 'Theo dõi chúng tôi',
    'footer.rights': '© 2024 Bảo tàng. Bản quyền thuộc về chúng tôi.'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};