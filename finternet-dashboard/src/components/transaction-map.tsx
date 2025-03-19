"use client";

import { useMemo, useEffect, useRef } from "react";
import type { Transaction } from "@/lib/types";

interface TransactionMapProps {
  transactions: Transaction[];
}

export default function TransactionMap({ transactions }: TransactionMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Process transactions to get geo data
  const geoData = useMemo(() => {
    const data: Record<string, { from: number; to: number; count: number }> =
      {};

    transactions.forEach((tx) => {
      const key = `${tx.fromGeo}-${tx.toGeo}`;
      if (!data[key]) {
        data[key] = { from: tx.fromGeo, to: tx.toGeo, count: 0 };
      }
      data[key].count += 1;
    });

    return Object.values(data);
  }, [transactions]);

  // Draw the map
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas dimensions
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, rect.width, rect.height);

    // Map coordinates for each geo (simplified for demo)
    const geoCoords = {
      1: { x: rect.width * 0.2, y: rect.height * 0.3 },
      2: { x: rect.width * 0.4, y: rect.height * 0.2 },
      3: { x: rect.width * 0.6, y: rect.height * 0.3 },
      4: { x: rect.width * 0.8, y: rect.height * 0.2 },
      5: { x: rect.width * 0.5, y: rect.height * 0.7 },
    };

    // Draw geo nodes
    Object.entries(geoCoords).forEach(([geo, coords]) => {
      // Draw node
      ctx.beginPath();
      ctx.arc(coords.x, coords.y, 15, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(59, 130, 246, 0.3)";
      ctx.fill();
      ctx.strokeStyle = "#3b82f6";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw label
      ctx.fillStyle = "white";
      ctx.font = "12px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`Geo ${geo}`, coords.x, coords.y);
    });

    // Draw connections
    geoData.forEach(({ from, to, count }) => {
      if (from === to) return; // Skip same geo

      const fromCoords = geoCoords[from as keyof typeof geoCoords];
      const toCoords = geoCoords[to as keyof typeof geoCoords];

      // Calculate line thickness based on count
      const maxThickness = 5;
      const minThickness = 1;
      const maxCount = Math.max(...geoData.map((d) => d.count));
      const thickness =
        minThickness + (count / maxCount) * (maxThickness - minThickness);

      // Draw connection line
      ctx.beginPath();
      ctx.moveTo(fromCoords.x, fromCoords.y);
      ctx.lineTo(toCoords.x, toCoords.y);
      ctx.strokeStyle = "rgba(168, 85, 247, 0.6)";
      ctx.lineWidth = thickness;
      ctx.stroke();

      // Draw animated dots along the line
      const now = Date.now();
      const dotCount = Math.max(1, Math.floor(count / 5));

      for (let i = 0; i < dotCount; i++) {
        const progress = (now / 1000 + i / dotCount) % 1;
        const x = fromCoords.x + (toCoords.x - fromCoords.x) * progress;
        const y = fromCoords.y + (toCoords.y - fromCoords.y) * progress;

        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#a855f7";
        ctx.fill();
      }
    });

    // Animation loop
    const animate = () => {
      requestAnimationFrame(() => {
        if (canvas) {
          // Redraw the map
          ctx.clearRect(0, 0, rect.width, rect.height);

          // Draw geo nodes
          Object.entries(geoCoords).forEach(([geo, coords]) => {
            ctx.beginPath();
            ctx.arc(coords.x, coords.y, 15, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(59, 130, 246, 0.3)";
            ctx.fill();
            ctx.strokeStyle = "#3b82f6";
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.fillStyle = "white";
            ctx.font = "12px sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(`Geo ${geo}`, coords.x, coords.y);
          });

          // Draw connections with animated dots
          geoData.forEach(({ from, to, count }) => {
            if (from === to) return;

            const fromCoords = geoCoords[from as keyof typeof geoCoords];
            const toCoords = geoCoords[to as keyof typeof geoCoords];

            const maxThickness = 5;
            const minThickness = 1;
            const maxCount = Math.max(...geoData.map((d) => d.count));
            const thickness =
              minThickness + (count / maxCount) * (maxThickness - minThickness);

            ctx.beginPath();
            ctx.moveTo(fromCoords.x, fromCoords.y);
            ctx.lineTo(toCoords.x, toCoords.y);
            ctx.strokeStyle = "rgba(168, 85, 247, 0.6)";
            ctx.lineWidth = thickness;
            ctx.stroke();

            const now = Date.now();
            const dotCount = Math.max(1, Math.floor(count / 5));

            for (let i = 0; i < dotCount; i++) {
              const progress = (now / 1000 + i / dotCount) % 1;
              const x = fromCoords.x + (toCoords.x - fromCoords.x) * progress;
              const y = fromCoords.y + (toCoords.y - fromCoords.y) * progress;

              ctx.beginPath();
              ctx.arc(x, y, 3, 0, Math.PI * 2);
              ctx.fillStyle = "#a855f7";
              ctx.fill();
            }
          });
        }

        animate();
      });
    };

    animate();

    // Cleanup
    return () => {
      // Cancel animation frame if needed
    };
  }, [geoData]);

  return (
    <div className="relative w-full h-[300px]">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}