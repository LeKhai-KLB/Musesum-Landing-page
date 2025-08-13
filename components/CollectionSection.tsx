"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Gem, Building, Music, ArrowRight, Eye, Heart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ImageWithSkeleton from "@/components/ui/image-with-skeleton";

export default function CollectionSection() {
  const { t } = useLanguage();

  const collections = {
    artifacts: [
      {
        id: 1,
        title: "Ancient Pottery Collection",
        image:
          "https://images.pexels.com/photos/1153976/pexels-photo-1153976.jpeg",
        description:
          "Ceramic vessels from 3000-1000 BCE showcasing ancient craftsmanship",
        period: "Bronze Age",
        region: "Mediterranean",
        items: "245 pieces",
      },
      {
        id: 2,
        title: "Medieval Manuscripts",
        image:
          "https://images.pexels.com/photos/159867/books-book-pages-read-159867.jpeg",
        description: "Illuminated texts and scrolls from medieval monasteries",
        period: "Medieval",
        region: "Europe",
        items: "89 manuscripts",
      },
      {
        id: 3,
        title: "Ancient Tools & Weapons",
        image:
          "https://images.pexels.com/photos/1537008/pexels-photo-1537008.jpeg",
        description: "Stone and metal implements used by early civilizations",
        period: "Neolithic",
        region: "Global",
        items: "156 artifacts",
      },
    ],
    monuments: [
      {
        id: 4,
        title: "Classical Architecture",
        image:
          "https://images.pexels.com/photos/161901/paris-sunset-france-monument-161901.jpeg",
        description:
          "Greek and Roman architectural elements and reconstructions",
        period: "Classical",
        region: "Mediterranean",
        items: "67 structures",
      },
      {
        id: 5,
        title: "Medieval Castles",
        image:
          "https://images.pexels.com/photos/1878293/pexels-photo-1878293.jpeg",
        description: "Fortifications and palace models from the Middle Ages",
        period: "Medieval",
        region: "Europe",
        items: "34 models",
      },
      {
        id: 6,
        title: "Temple Complexes",
        image:
          "https://images.pexels.com/photos/1583473/pexels-photo-1583473.jpeg",
        description: "Sacred architectural sites from various cultures",
        period: "Ancient",
        region: "Asia",
        items: "28 temples",
      },
    ],
    heritage: [
      {
        id: 7,
        title: "Traditional Music",
        image:
          "https://images.pexels.com/photos/2363807/pexels-photo-2363807.jpeg",
        description: "Folk songs, instruments, and musical traditions",
        period: "Traditional",
        region: "Global",
        items: "312 recordings",
      },
      {
        id: 8,
        title: "Craft Traditions",
        image:
          "https://images.pexels.com/photos/8923899/pexels-photo-8923899.jpeg",
        description: "Artisan techniques and traditional craftsmanship methods",
        period: "Traditional",
        region: "Local",
        items: "78 techniques",
      },
      {
        id: 9,
        title: "Oral Histories",
        image:
          "https://images.pexels.com/photos/3059748/pexels-photo-3059748.jpeg",
        description: "Stories, legends, and cultural narratives",
        period: "Traditional",
        region: "Regional",
        items: "456 stories",
      },
    ],
  };

  const tabConfig = [
    {
      id: "artifacts",
      label: t("collection.artifacts"),
      icon: Gem,
      color: "text-blue-600",
    },
    {
      id: "monuments",
      label: t("collection.monuments"),
      icon: Building,
      color: "text-green-600",
    },
    {
      id: "heritage",
      label: t("collection.heritage"),
      icon: Music,
      color: "text-purple-600",
    },
  ];

  const periodColors = {
    "Bronze Age": "bg-amber-100 text-amber-700",
    Medieval: "bg-purple-100 text-purple-700",
    Neolithic: "bg-green-100 text-green-700",
    Classical: "bg-blue-100 text-blue-700",
    Ancient: "bg-red-100 text-red-700",
    Traditional: "bg-orange-100 text-orange-700",
  };

  return (
    <section
      id="collections"
      className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50"
    >
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="text-center mb-16">
          <Badge className="bg-red-100 text-red-700 px-4 py-2 mb-4">
            Explore Our Treasures
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {t("collection.title")}
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover thousands of carefully preserved artifacts, monuments, and
            cultural heritage items
          </p>
        </div>

        <Tabs defaultValue="artifacts" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-12 h-auto p-2 bg-white shadow-lg rounded-xl">
            {tabConfig.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="flex items-center gap-3 py-4 px-6 data-[state=active]:bg-red-600 data-[state=active]:text-white transition-all duration-300 rounded-lg"
                >
                  <IconComponent
                    className={`w-5 h-5 ${tab.color} data-[state=active]:text-white`}
                  />
                  <span className="font-medium">{tab.label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {Object.entries(collections).map(([key, items]) => (
            <TabsContent key={key} value={key} className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {items.map((item, index) => (
                  <Card
                    key={item.id}
                    className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white"
                    style={{
                      animationDelay: `${index * 150}ms`,
                    }}
                  >
                    <div className="relative overflow-hidden">
                      <ImageWithSkeleton
                        src={item.image}
                        alt={item.title}
                        className="h-48 w-full transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {/* Floating Badges */}
                      <div className="absolute top-4 left-4 space-y-2">
                        <Badge
                          className={`${
                            periodColors[
                              item.period as keyof typeof periodColors
                            ]
                          } shadow-lg`}
                        >
                          {item.period}
                        </Badge>
                        <Badge
                          variant="secondary"
                          className="bg-white/90 text-gray-800 shadow-lg"
                        >
                          {item.region}
                        </Badge>
                      </div>

                      {/* Hover Actions */}
                      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Button
                          size="sm"
                          variant="secondary"
                          className="bg-white/90 text-gray-800 hover:bg-white"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          className="bg-white/90 text-gray-800 hover:bg-white"
                        >
                          <Heart className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-red-600 transition-colors">
                          {item.title}
                        </h3>
                        <Badge variant="outline" className="text-xs">
                          {item.items}
                        </Badge>
                      </div>
                      <p className="text-gray-600 leading-relaxed mb-4">
                        {item.description}
                      </p>
                      <Button
                        variant="ghost"
                        className="group/button text-red-600 hover:text-red-700 p-0 h-auto font-semibold"
                      >
                        Explore Collection
                        <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/button:translate-x-1" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
