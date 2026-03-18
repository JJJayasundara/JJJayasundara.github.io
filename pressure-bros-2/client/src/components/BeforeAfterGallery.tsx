import React, { useRef, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface BeforeAfterPair {
  id: number;
  before: string;
  after: string;
  title: string;
}

interface BeforeAfterGalleryProps {
  images: BeforeAfterPair[];
}

export const BeforeAfterGallery: React.FC<BeforeAfterGalleryProps> = ({ images }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScroll);
      return () => container.removeEventListener('scroll', checkScroll);
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative w-full py-12">
      {/* Navigation Buttons */}
      {canScrollLeft && (
        <button
          onClick={() => scroll('left')}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-accent hover:bg-accent/80 text-background p-3 rounded-full transition-all duration-300 shadow-lg"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {canScrollRight && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-accent hover:bg-accent/80 text-background p-3 rounded-full transition-all duration-300 shadow-lg"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Scroll Container */}
      <div
        ref={scrollContainerRef}
        className="flex gap-8 overflow-x-auto scroll-smooth px-12 pb-4"
        style={{ scrollBehavior: 'smooth' }}
      >
        {images.map((pair) => (
          <div
            key={pair.id}
            className="flex-shrink-0 w-96 h-96 perspective"
            style={{
              perspective: '1000px',
            }}
          >
            {/* 3D Card Container */}
            <div
              className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl transition-transform duration-500 hover:scale-105"
              style={{
                transformStyle: 'preserve-3d',
                transform: 'rotateY(0deg) rotateX(0deg)',
              }}
            >
              {/* Before/After Comparison */}
              <div className="relative w-full h-full">
                {/* Before Image */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-red-600/20">
                  <img
                    src={pair.before}
                    alt="Before"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold text-sm">
                    VORHER
                  </div>
                </div>

                {/* After Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-green-600/20 opacity-0 hover:opacity-100 transition-opacity duration-500">
                  <img
                    src={pair.after}
                    alt="After"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-green-500 text-white px-4 py-2 rounded-full font-bold text-sm">
                    NACHHER
                  </div>
                </div>

                {/* Title */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background via-background/80 to-transparent p-6">
                  <h3 className="text-xl font-bold text-foreground">{pair.title}</h3>
                </div>

                {/* Hover Indicator */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-500 bg-background/40 backdrop-blur-sm">
                  <p className="text-white font-bold text-lg">Hover zum Vergleich</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="flex justify-center gap-2 mt-8">
        {images.map((_, index) => (
          <div
            key={index}
            className="w-2 h-2 rounded-full bg-accent/40 transition-all duration-300"
          />
        ))}
      </div>
    </div>
  );
};
