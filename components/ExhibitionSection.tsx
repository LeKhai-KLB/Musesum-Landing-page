"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Users, Clock, Zap, Eye, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ImageWithSkeleton from "@/components/ui/image-with-skeleton";

export default function ExhibitionSection() {
  const { t } = useLanguage();

  const exhibitions = [
    {
      id: "permanent",
      title: t("exhibition.permanent.title"),
      description: t("exhibition.permanent.description"),
      image:
        "https://images.pexels.com/photos/1004584/pexels-photo-1004584.jpeg",
      icon: Users,
      color: "bg-blue-500",
      badge: "Always Open",
      visitors: "2.5K+ visitors",
    },
    {
      id: "thematic",
      title: t("exhibition.thematic.title"),
      description: t("exhibition.thematic.description"),
      image:
        "https://images.pexels.com/photos/33410231/pexels-photo-33410231/free-photo-of-t-ng-tr-s-sinh-b-ng-vang-trong-ban-th-nha-th-y.jpeg",
      icon: Clock,
      color: "bg-green-500",
      badge: "Limited Time",
      visitors: "1.8K+ visitors",
    },
    {
      id: "3d",
      title: t("exhibition.3d.title"),
      description: t("exhibition.3d.description"),
      image:
        "https://images.pexels.com/photos/3761545/pexels-photo-3761545.jpeg",
      icon: Zap,
      color: "bg-purple-500",
      badge: "Virtual",
      visitors: "5.2K+ visitors",
    },
  ];

  return (
    <section
      id="exhibitions"
      className="py-20 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50"
    >
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="text-center mb-16">
          <Badge className="bg-red-100 text-red-700 px-4 py-2 mb-4">
            Discover Our World
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {t("exhibition.title")}
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Immerse yourself in carefully curated exhibitions that bring history
            to life
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {exhibitions.map((exhibition, index) => {
            const IconComponent = exhibition.icon;
            return (
              <Card
                key={exhibition.id}
                className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 bg-white"
                style={{
                  animationDelay: `${index * 200}ms`,
                }}
              >
                <div className="relative overflow-hidden">
                  <ImageWithSkeleton
                    src={exhibition.image}
                    alt={exhibition.title}
                    className="h-64 w-full transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Floating Icon */}
                  <div
                    className={`absolute top-4 left-4 p-3 rounded-full ${exhibition.color} text-white shadow-lg transform transition-transform group-hover:scale-110`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>

                  {/* Badge */}
                  <Badge className="absolute top-4 right-4 bg-white/90 text-gray-800 shadow-lg">
                    {exhibition.badge}
                  </Badge>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button className="bg-white text-gray-900 hover:bg-gray-100">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-red-600 transition-colors">
                      {exhibition.title}
                    </h3>
                  </div>

                  <p className="text-gray-600 leading-relaxed mb-4">
                    {exhibition.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Users className="w-4 h-4" />
                      <span>{exhibition.visitors}</span>
                    </div>

                    <Button
                      variant="ghost"
                      className="group/button text-red-600 hover:text-red-700 p-0 h-auto font-semibold"
                    >
                      {t("hero.learnMore")}
                      <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/button:translate-x-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Button
            size="lg"
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4"
          >
            <Calendar className="w-5 h-5 mr-2" />
            Plan Your Visit
          </Button>
        </div>
      </div>
    </section>
  );
}
