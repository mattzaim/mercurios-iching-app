import React from "react";
import BinaryBackground from "./BinaryBackground";

const DESIGN_W = 340;
const DESIGN_H = 890;

interface ScaledScreenLayoutProps {
  scale: number;
  backgroundColor: string;
  showBinaryBackground?: boolean;
  binaryColor?: string;
  showOverlay?: boolean;
  overlayColor?: string;
  gap?: number;
  children: React.ReactNode;
}

export default function ScaledScreenLayout({
  scale,
  backgroundColor,
  showBinaryBackground = false,
  binaryColor,
  showOverlay = false,
  overlayColor,
  gap = 48,
  children,
}: ScaledScreenLayoutProps) {
  return (
    <div
      className="min-h-dvh w-full flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        backgroundColor,
        padding: 'env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)',
      }}
    >
      {showBinaryBackground && binaryColor && (
        <BinaryBackground color={binaryColor} />
      )}

      <div
        style={{
          width: `${DESIGN_W * scale}px`,
          height: `${DESIGN_H * scale}px`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div
          className="flex flex-col items-center"
          style={{
            gap: `${gap}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
            position: 'relative',
          }}
        >
          {showOverlay && (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: overlayColor, opacity: 0.7, borderRadius: '18px', zIndex: -1 }} />
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
