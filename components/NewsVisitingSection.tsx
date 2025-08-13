"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Clock,
  MapPin,
  Ticket,
  Users,
  Phone,
  Mail,
  ArrowRight,
  Newspaper,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ImageWithSkeleton from "@/components/ui/image-with-skeleton";

export default function NewsVisitingSection() {
  const { t } = useLanguage();

  const news = [
    {
      id: 1,
      title: "New Archaeological Discoveries Exhibition Opens",
      date: "2024-01-15",
      image:
        "https://images.pexels.com/photos/4792479/pexels-photo-4792479.jpeg",
      excerpt:
        "Discover the latest archaeological finds from recent excavations across the Mediterranean region...",
      category: "Exhibition",
      readTime: "3 min read",
    },
    {
      id: 2,
      title: "Digital Archive Launch",
      date: "2024-01-10",
      image:
        "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg",
      excerpt:
        "Access thousands of historical documents online through our new digital platform...",
      category: "Digital",
      readTime: "2 min read",
    },
    {
      id: 3,
      title: "Family Workshop Weekend",
      date: "2024-01-08",
      image:
        "https://images.pexels.com/photos/8923899/pexels-photo-8923899.jpeg",
      excerpt:
        "Join us for educational activities designed for families and children of all ages...",
      category: "Event",
      readTime: "4 min read",
    },
  ];

  const categoryColors = {
    Exhibition: "bg-blue-100 text-blue-700",
    Digital: "bg-green-100 text-green-700",
    Event: "bg-purple-100 text-purple-700",
  };

  return (
    <section
      id="visit"
      className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50"
    >
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* News Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-8">
              <div>
                <Badge className="bg-red-100 text-red-700 px-4 py-2 mb-4">
                  <Newspaper className="w-4 h-4 mr-2" />
                  Stay Updated
                </Badge>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                  {t("news.title")}
                </h2>
              </div>
              <div className="w-16 h-1 bg-red-600"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Featured News */}
              <Card className="md:col-span-2 group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="md:flex">
                  <div className="h-48 md:h-auto md:w-1/2 overflow-hidden">
                    <ImageWithSkeleton
                      src={news[0].image}
                      alt={news[0].title}
                      className="h-full w-full group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="md:w-1/2 p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge
                        className={
                          categoryColors[
                            news[0].category as keyof typeof categoryColors
                          ]
                        }
                      >
                        {news[0].category}
                      </Badge>
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="w-4 h-4 mr-1" />
                        {news[0].date}
                      </div>
                      <span className="text-sm text-gray-500">
                        {news[0].readTime}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-red-600 transition-colors">
                      {news[0].title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {news[0].excerpt}
                    </p>
                    <Button
                      variant="ghost"
                      className="text-red-600 hover:text-red-700 p-0"
                    >
                      Read More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Smaller News Items */}
              {news.slice(1).map((item) => (
                <Card
                  key={item.id}
                  className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="h-32 overflow-hidden">
                    <ImageWithSkeleton
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="text-xs">
                        {item.category}
                      </Badge>
                      <span className="text-xs text-gray-500">{item.date}</span>
                      <span className="text-xs text-gray-500">
                        {item.readTime}
                      </span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-red-600 transition-colors line-clamp-2">
                      {item.title}
                    </h4>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                      {item.excerpt}
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-600 hover:text-red-700 p-0 h-auto"
                    >
                      Read More
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Visiting Info Section */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-lg bg-white sticky top-24">
              <CardHeader className="bg-gradient-to-r from-red-600 to-red-700 text-white">
                <CardTitle className="flex items-center text-xl">
                  <MapPin className="w-5 h-5 mr-2" />
                  {t("news.visitingInfo")}
                </CardTitle>
              </CardHeader>

              <CardContent className="p-6 space-y-6">
                {/* Opening Hours */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Clock className="w-5 h-5 mr-2 text-red-600" />
                    {t("news.openingHours")}
                  </h4>
                  <div className="space-y-2 text-sm text-gray-600 bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between">
                      <span className="font-medium">{t("news.monday")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">{t("news.weekend")}</span>
                    </div>
                  </div>
                </div>

                {/* Ticket Info */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Ticket className="w-5 h-5 mr-2 text-red-600" />
                    {t("news.ticketInfo")}
                  </h4>
                  <div className="space-y-3 text-sm text-gray-600">
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span>{t("news.adult")}</span>
                      <Badge variant="secondary">Popular</Badge>
                    </div>
                    <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                      <span>{t("news.student")}</span>
                    </div>
                    <div className="flex justify-between p-3 bg-green-50 rounded-lg text-green-700">
                      <span>{t("news.child")}</span>
                      <Badge className="bg-green-100 text-green-700">
                        Free
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Contact Info */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Phone className="w-5 h-5 mr-2 text-red-600" />
                    {t("footer.contact")}
                  </h4>
                  <div className="space-y-3 text-sm text-gray-600">
                    <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <Phone className="w-4 h-4 mr-3 text-red-600" />
                      <span>{t("footer.phone")}</span>
                    </div>
                    <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <Mail className="w-4 h-4 mr-3 text-red-600" />
                      <span>{t("footer.email")}</span>
                    </div>
                  </div>
                </div>

                <Button className="w-full bg-red-600 hover:bg-red-700 text-white py-3">
                  <Ticket className="w-4 h-4 mr-2" />
                  {t("news.bookNow")}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
