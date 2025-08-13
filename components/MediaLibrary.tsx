"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Eye,
  Heart,
  Share2,
  Download,
  Play,
  Image as ImageIcon,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ImageWithSkeleton from "@/components/ui/image-with-skeleton";

export default function MediaLibrary() {
  const { t } = useLanguage();
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const mediaItems = [
    {
      id: 1,
      title: "Ancient Pottery Workshop",
      description:
        "Traditional ceramic making techniques passed down through generations",
      image:
        "https://images.pexels.com/photos/1153976/pexels-photo-1153976.jpeg",
      category: "Workshop",
      type: "image",
      height: "h-64",
      views: "2.3K",
      likes: "156",
    },
    {
      id: 2,
      title: "Medieval Manuscript Restoration",
      description:
        "Preserving historical documents using modern conservation techniques",
      image:
        "https://images.pexels.com/photos/159867/books-book-pages-read-159867.jpeg",
      category: "Conservation",
      type: "video",
      height: "h-80",
      views: "4.1K",
      likes: "289",
    },
    {
      id: 3,
      title: "Archaeological Excavation",
      description: "Recent discoveries from our Mediterranean dig site",
      image:
        "https://images.pexels.com/photos/4792478/pexels-photo-4792478.jpeg",
      category: "Archaeology",
      type: "image",
      height: "h-56",
      views: "1.8K",
      likes: "134",
    },
    {
      id: 4,
      title: "Classical Architecture Tour",
      description:
        "Exploring ancient Greek columns and their architectural significance",
      image:
        "https://images.pexels.com/photos/161901/paris-sunset-france-monument-161901.jpeg",
      category: "Architecture",
      type: "video",
      height: "h-72",
      views: "3.2K",
      likes: "245",
    },
    {
      id: 5,
      title: "Traditional Music Performance",
      description: "Folk musicians performing in authentic period costumes",
      image:
        "https://images.pexels.com/photos/2363807/pexels-photo-2363807.jpeg",
      category: "Performance",
      type: "video",
      height: "h-60",
      views: "5.7K",
      likes: "412",
    },
    {
      id: 6,
      title: "Ancient Tools Exhibition",
      description: "Stone age implements and their uses in daily life",
      image:
        "https://images.pexels.com/photos/1537008/pexels-photo-1537008.jpeg",
      category: "Exhibition",
      type: "image",
      height: "h-68",
      views: "2.9K",
      likes: "198",
    },
  ];

  const categoryColors = {
    Workshop: "bg-blue-100 text-blue-700",
    Conservation: "bg-green-100 text-green-700",
    Archaeology: "bg-orange-100 text-orange-700",
    Architecture: "bg-purple-100 text-purple-700",
    Performance: "bg-pink-100 text-pink-700",
    Exhibition: "bg-red-100 text-red-700",
  };

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-50 via-cyan-50 to-teal-50">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="text-center mb-16">
          <Badge className="bg-red-100 text-red-700 px-4 py-2 mb-4">
            Visual Stories
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {t("media.title")}
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Immerse yourself in our rich collection of images, videos, and
            interactive media
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          {mediaItems.map((item, index) => (
            <Card
              key={item.id}
              className={`break-inside-avoid mb-6 group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white ${item.height}`}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <div className="relative h-full overflow-hidden">
                <ImageWithSkeleton
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-300 ${
                    hoveredItem === item.id ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Category Badge */}
                <Badge
                  className={`absolute top-4 left-4 ${
                    categoryColors[item.category as keyof typeof categoryColors]
                  } shadow-lg`}
                >
                  {item.category}
                </Badge>

                {/* Media Type Icon */}
                <div className="absolute top-4 right-4">
                  {item.type === "video" ? (
                    <div className="p-2 bg-white/20 backdrop-blur-sm rounded-full">
                      <Play className="w-5 h-5 text-white" />
                    </div>
                  ) : (
                    <div className="p-2 bg-white/20 backdrop-blur-sm rounded-full">
                      <ImageIcon className="w-5 h-5 text-white" />
                    </div>
                  )}
                </div>

                {/* Content Overlay */}
                <div
                  className={`absolute bottom-0 left-0 right-0 p-6 text-white transform transition-all duration-300 ${
                    hoveredItem === item.id
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0"
                  }`}
                >
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-200 mb-4 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-300">
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>{item.views}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      <span>{item.likes}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-white hover:bg-white/20"
                    >
                      <Heart className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-white hover:bg-white/20"
                    >
                      <Share2 className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-white hover:bg-white/20"
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <Button
            size="lg"
            variant="outline"
            className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
          >
            Load More Media
          </Button>
        </div>
      </div>
    </section>
  );
}
