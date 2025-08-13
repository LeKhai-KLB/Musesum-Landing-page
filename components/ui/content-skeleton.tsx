"use client";

import { Skeleton } from "@/components/ui/skeleton";

interface ContentSkeletonProps {
  variant?: "card" | "article" | "hero" | "media";
  className?: string;
}

export default function ContentSkeleton({
  variant = "card",
  className = "",
}: ContentSkeletonProps) {
  const skeletonVariants = {
    card: (
      <div className={`space-y-4 ${className}`}>
        <Skeleton className="h-48 w-full rounded-lg" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-2/3" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-8 w-20 rounded-full" />
          <Skeleton className="h-8 w-16 rounded-full" />
        </div>
      </div>
    ),

    article: (
      <div className={`space-y-4 ${className}`}>
        <Skeleton className="h-32 w-full rounded-lg" />
        <div className="space-y-2">
          <Skeleton className="h-6 w-3/4" />
          <div className="flex gap-2">
            <Skeleton className="h-4 w-16 rounded-full" />
            <Skeleton className="h-4 w-20" />
          </div>
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>
    ),

    hero: (
      <div className={`space-y-6 ${className}`}>
        <div className="space-y-4">
          <Skeleton className="h-8 w-32 rounded-full" />
          <Skeleton className="h-16 w-3/4" />
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-2/3" />
        </div>
        <div className="flex gap-4">
          <Skeleton className="h-12 w-32 rounded-lg" />
          <Skeleton className="h-12 w-28 rounded-lg" />
        </div>
      </div>
    ),

    media: (
      <div className={`space-y-3 ${className}`}>
        <Skeleton className="h-64 w-full rounded-lg" />
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Skeleton className="h-4 w-20 rounded-full" />
            <Skeleton className="h-6 w-6 rounded-full" />
          </div>
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-3 w-full" />
          <div className="flex gap-4 pt-2">
            <Skeleton className="h-3 w-12" />
            <Skeleton className="h-3 w-12" />
          </div>
        </div>
      </div>
    ),
  };

  return skeletonVariants[variant];
}
