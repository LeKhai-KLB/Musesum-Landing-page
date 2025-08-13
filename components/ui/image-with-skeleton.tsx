"use client";

import { useState } from "react";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import { ImageIcon } from "lucide-react";

interface ImageWithSkeletonProps {
  src: string;
  alt: string;
  className?: string;
  fallbackSrc?: string;
  aspectRatio?: "square" | "video" | "portrait" | "landscape";
  skeletonClassName?: string;
}

export default function ImageWithSkeleton({
  src,
  alt,
  className = "",
  fallbackSrc = "https://via.placeholder.com/800x600/f3f4f6/9ca3af?text=Museum+Image",
  aspectRatio = "landscape",
  skeletonClassName = "",
}: ImageWithSkeletonProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [imageSrc, setImageSrc] = useState(src);

  const aspectRatioClasses = {
    square: "aspect-square",
    video: "aspect-video",
    portrait: "aspect-[3/4]",
    landscape: "aspect-[4/3]",
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImageSrc(fallbackSrc);
    } else {
      setIsLoading(false);
    }
  };

  // Check if className already contains height/width classes
  const hasCustomDimensions =
    className.includes("h-") || className.includes("w-");
  const containerClasses = hasCustomDimensions
    ? `relative overflow-hidden ${className}`
    : `relative overflow-hidden ${aspectRatioClasses[aspectRatio]} ${className}`;

  return (
    <div className={containerClasses}>
      {isLoading && (
        <Skeleton
          className={`absolute inset-0 w-full h-full ${skeletonClassName}`}
        >
          <div className="flex items-center justify-center h-full">
            <ImageIcon className="w-8 h-8 text-gray-400" />
          </div>
        </Skeleton>
      )}

      {hasError && imageSrc === fallbackSrc ? (
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <ImageIcon className="w-12 h-12 mx-auto mb-2" />
            <p className="text-sm">Image not available</p>
          </div>
        </div>
      ) : (
        <Image
          src={imageSrc}
          alt={alt}
          fill
          className={`object-cover transition-opacity duration-300 ${
            isLoading ? "opacity-0" : "opacity-100"
          }`}
          onLoad={handleLoad}
          onError={handleError}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      )}
    </div>
  );
}
