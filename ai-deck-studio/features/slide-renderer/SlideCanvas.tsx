'use client';

import React, { useRef, useState } from 'react';
import { Slide } from '@/types/deck';
import { defaultTemplate } from '@/templates/default';

interface SlideCanvasProps {
  slide: Slide;
}

export function SlideCanvas({ slide }: SlideCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);

  return (
    <div 
      ref={canvasRef}
      className="slide-canvas-element relative w-full aspect-[9/16] overflow-hidden flex flex-col justify-center items-center p-8 text-center"
      style={{
        backgroundColor: defaultTemplate.colors.background,
        color: defaultTemplate.colors.text,
      }}
    >
      {/* Decorative gradient orb */}
      <div 
        className="absolute top-0 left-0 w-full h-1/2 opacity-30 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${defaultTemplate.colors.accent}, transparent 70%)`
        }}
      />

      <div className="z-10 w-full">
        {/* Type Badge */}
        <div className="mb-6 inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full border border-white/20 text-white/70">
          {slide.type}
        </div>

        <h2 
          className="font-bold leading-tight mb-6"
          style={{
            fontSize: defaultTemplate.typography.titleSize,
            fontWeight: defaultTemplate.typography.titleWeight,
          }}
        >
          {slide.title}
        </h2>

        <p 
          className="text-white/80"
          style={{
            fontSize: defaultTemplate.typography.bodySize,
            fontWeight: defaultTemplate.typography.bodyWeight,
          }}
        >
          {slide.body}
        </p>
      </div>

      {/* Social Watermark */}
      <div className="absolute bottom-6 left-0 w-full flex justify-center items-center flex-col gap-2">
        <div className="text-white/40 text-sm font-semibold tracking-wide flex items-center gap-1.5">
          <svg className="w-4 h-4 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
          @cjtechstudio
        </div>
        <div className="w-1/4 h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>
    </div>
  );
}
