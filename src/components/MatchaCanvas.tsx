"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const FRAME_COUNT = 120;
// We fell back to .jpg in the script
const getFramePath = (index: number) => `/sequence/frame_${index}.jpg`;

export default function MatchaCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth the scroll progress to give liquid splashes a fluid, less jittery feel
  const springProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const frameIndex = useTransform(springProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    // Preload images in parallel
    let isCancelled = false;
    
    const loadImages = async () => {
      let loadedCount = 0;
      const promises = [];

      for (let i = 0; i < FRAME_COUNT; i++) {
        promises.push(new Promise<HTMLImageElement>((resolve) => {
          const img = new Image();
          img.onload = () => {
            if (!isCancelled) {
              loadedCount++;
              setLoaded(loadedCount);
            }
            resolve(img);
          };
          img.onerror = () => {
            if (!isCancelled) {
              console.error("Failed to load frame", i, getFramePath(i));
              loadedCount++;
              setLoaded(loadedCount);
            }
            resolve(img);
          };
          img.src = getFramePath(i);
        }));
      }
      
      const loadedImages = await Promise.all(promises);
      if (!isCancelled) {
        console.log("All images loaded!");
        setImages(loadedImages);
      }
    };

    loadImages();
    return () => { isCancelled = true; };
  }, []);

  useEffect(() => {
    if (images.length === 0) return;

    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const currentFrame = Math.round(frameIndex.get());
      const image = images[currentFrame];

      if (image && image.complete && image.naturalWidth !== 0) {
        // Handle responsive scaling (object-fit: contain to ensure top isn't cut off)
        const canvasRatio = canvas.width / canvas.height;
        const imageRatio = image.width / image.height;

        let renderWidth = canvas.width;
        let renderHeight = canvas.height;
        let oX = 0;
        let oY = 0;

        if (canvasRatio > imageRatio) {
          // Canvas is wider than image (scale by height)
          renderWidth = canvas.height * imageRatio;
          oX = (canvas.width - renderWidth) / 2;
        } else {
          // Image is wider than canvas (scale by width)
          renderHeight = canvas.width / imageRatio;
          oY = (canvas.height - renderHeight) / 2;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(image, oX, oY, renderWidth, renderHeight);
      }
    };

    render();
    const unsubscribe = frameIndex.on("change", render);

    // Initial setups
    const handleResize = () => {
      if (canvasRef.current) {
        // Set actual size in memory (scaled by window.devicePixelRatio for retina)
        const dpr = window.devicePixelRatio || 1;
        canvasRef.current.width = window.innerWidth * dpr;
        canvasRef.current.height = window.innerHeight * dpr;
        render();
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener("resize", handleResize);
    };
  }, [images, frameIndex]);

  return (
    <div ref={containerRef} className="w-full relative bg-[#050505]">
      {loaded < FRAME_COUNT ? (
        <div className="flex flex-col items-center justify-center w-full h-screen text-white/90">
          <h2 className="text-sm tracking-widest uppercase mb-4 text-matcha animate-pulse">Loading Experience</h2>
          <div className="h-0.5 w-64 bg-white/20 relative overflow-hidden rounded-full">
            <div 
              className="absolute left-0 top-0 bottom-0 bg-matcha transition-all duration-300 ease-out" 
              style={{ width: `${(loaded / FRAME_COUNT) * 100}%` }}
            />
          </div>
        </div>
      ) : (
        <div className="h-[400vh] w-full relative">
          <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050505]">
            {/* Canvas is absolutely positioned */}
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ width: "100%", height: "100%" }}
            />

            <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center text-center px-4">
              
              <BeatText 
                progress={scrollYProgress} 
                range={[0, 0.2]} 
                title="ARTISAN CRAFTED" 
                subtitle="The perfect balance of earth and energy." 
              />
              
              <BeatText 
                progress={scrollYProgress} 
                range={[0.25, 0.45]} 
                title="KINETIC CHILL" 
                subtitle="Crystalline ice suspended in a moment of freshness." 
              />

              <BeatText 
                progress={scrollYProgress} 
                range={[0.5, 0.7]} 
                title="THE DIRTY POUR" 
                subtitle="Rich espresso meets ceremonial grade matcha." 
              />

              <BeatText 
                progress={scrollYProgress} 
                range={[0.75, 0.95]} 
                title="TASTE THE MOMENT" 
                subtitle="Experience the fusion." 
              />

            </div>
            
            <ScrollIndicator progress={scrollYProgress} />
          </div>
        </div>
      )}
    </div>
  );
}

// Scrollytelling Beat Text Component
function BeatText({ progress, range, title, subtitle }: { 
  progress: any, 
  range: [number, number], 
  title: string, 
  subtitle: string 
}) {
  const start = range[0];
  const end = range[1];
  const fadeDur = 0.05; // 5% of scroll mapped to fade
  
  const opacity = useTransform(
    progress,
    [start, start + fadeDur, end - fadeDur, end],
    [0, 1, 1, 0]
  );
  
  // Create a subtle upward motion matching the splash energy
  const y = useTransform(
    progress,
    [start, end],
    [20, -20]
  );

  return (
    <motion.div 
      style={{ opacity, y }}
      className="absolute flex flex-col items-center justify-center max-w-xl mx-auto"
    >
      <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white/90 mb-4 drop-shadow-2xl">
        {title}
      </h2>
      <p className="text-lg md:text-xl tracking-tight text-white/60 drop-shadow-md">
        {subtitle}
      </p>
    </motion.div>
  );
}

function ScrollIndicator({ progress }: { progress: any }) {
  const opacity = useTransform(progress, [0, 0.1], [1, 0]);
  
  return (
    <motion.div 
      style={{ opacity }}
      className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
    >
      <span className="text-xs tracking-widest uppercase text-white/40">Scroll to Explore</span>
      <div className="w-[1px] h-12 bg-white/20 overflow-hidden relative">
        <motion.div
          animate={{ y: ["-100%", "100%"] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="absolute inset-0 bg-white"
        />
      </div>
    </motion.div>
  );
}
