'use client';

import { motion } from 'framer-motion';

interface PixelatedLogoProps {
  size?: number;
  animated?: boolean;
  className?: string;
}

export default function PixelatedLogo({ size = 200, animated = true, className = '' }: PixelatedLogoProps) {
  // Pixel grid for the "P" labyrinth shape (8x10 grid)
  const pixelGrid = [
    [1, 1, 1, 1, 1, 1, 0, 0],
    [1, 0, 0, 0, 0, 1, 1, 0],
    [1, 0, 1, 1, 0, 0, 1, 0],
    [1, 0, 1, 1, 1, 0, 1, 0],
    [1, 0, 0, 0, 1, 1, 1, 0],
    [1, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 0, 1, 1, 1, 0],
    [1, 0, 1, 0, 1, 0, 1, 0],
    [1, 0, 0, 0, 1, 0, 1, 0],
    [1, 1, 1, 1, 1, 1, 1, 0],
  ];

  const pixelSize = size / 8;
  const totalPixels = pixelGrid.flat().filter((p) => p === 1).length;
  let pixelIndex = 0;

  return (
    <div
      className={`relative ${className}`}
      style={{ width: size, height: size * 1.25 }}>
      {/* Glow effect behind */}
      <div
        className="absolute inset-0 blur-3xl opacity-60"
        style={{
          background: 'linear-gradient(135deg, rgba(0, 82, 212, 0.8) 0%, rgba(255, 69, 0, 0.6) 100%)',
          transform: 'scale(1.5)',
        }}
      />

      {/* Pixel grid */}
      <svg
        width={size}
        height={size * 1.25}
        viewBox={`0 0 ${8 * 10} ${10 * 10}`}
        className="relative z-10">
        <defs>
          <linearGradient
            id="pixelGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%">
            <stop
              offset="0%"
              stopColor="#0052D4"
            />
            <stop
              offset="100%"
              stopColor="#FF4500"
            />
          </linearGradient>
        </defs>

        {pixelGrid.map((row, rowIndex) =>
          row.map((pixel, colIndex) => {
            if (pixel === 0) return null;

            const currentPixelIndex = pixelIndex++;
            const delay = animated ? currentPixelIndex * 0.03 : 0;

            return (
              <motion.rect
                key={`${rowIndex}-${colIndex}`}
                x={colIndex * 10 + 1}
                y={rowIndex * 10 + 1}
                width={8}
                height={8}
                fill="url(#pixelGradient)"
                rx={1}
                initial={animated ? { opacity: 0, scale: 0 } : { opacity: 1, scale: 1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.3,
                  delay,
                  ease: 'easeOut',
                }}
              />
            );
          })
        )}
      </svg>
    </div>
  );
}
