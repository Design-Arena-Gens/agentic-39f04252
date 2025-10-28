'use client';

import { useEffect, useRef } from 'react';

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size to 16:9 aspect ratio (4K resolution)
    canvas.width = 3840;
    canvas.height = 2160;

    // Background - gaming room with RGB lighting
    const bgGradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    bgGradient.addColorStop(0, '#0a0a15');
    bgGradient.addColorStop(0.5, '#1a1a2e');
    bgGradient.addColorStop(1, '#16213e');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // RGB LED strips - blurred bokeh effect
    const rgbColors = [
      { x: 200, y: 400, color: 'rgba(255, 0, 100, 0.3)', size: 150 },
      { x: 3600, y: 500, color: 'rgba(0, 200, 255, 0.3)', size: 180 },
      { x: 300, y: 1800, color: 'rgba(255, 0, 200, 0.3)', size: 120 },
      { x: 3500, y: 1700, color: 'rgba(100, 255, 0, 0.3)', size: 140 },
      { x: 1920, y: 300, color: 'rgba(255, 100, 0, 0.25)', size: 160 },
    ];

    ctx.filter = 'blur(60px)';
    rgbColors.forEach(light => {
      const gradient = ctx.createRadialGradient(light.x, light.y, 0, light.x, light.y, light.size);
      gradient.addColorStop(0, light.color);
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(light.x - light.size, light.y - light.size, light.size * 2, light.size * 2);
    });
    ctx.filter = 'none';

    // Monitor glow (key light) - left side
    const monitorGlow = ctx.createRadialGradient(1200, 1080, 100, 1200, 1080, 800);
    monitorGlow.addColorStop(0, 'rgba(100, 150, 255, 0.4)');
    monitorGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = monitorGlow;
    ctx.fillRect(400, 300, 1600, 1600);

    // Secondary monitor glow - right side
    const secondMonitor = ctx.createRadialGradient(2800, 1000, 100, 2800, 1000, 600);
    secondMonitor.addColorStop(0, 'rgba(255, 100, 150, 0.3)');
    secondMonitor.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = secondMonitor;
    ctx.fillRect(2000, 400, 1400, 1400);

    // Rim light - back right
    const rimLight = ctx.createRadialGradient(2600, 800, 50, 2600, 800, 500);
    rimLight.addColorStop(0, 'rgba(255, 200, 100, 0.4)');
    rimLight.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = rimLight;
    ctx.fillRect(2100, 300, 1000, 1000);

    // Subject silhouette base - centered
    const centerX = 1920;
    const centerY = 1300;

    // Torso and shoulders
    ctx.fillStyle = '#2a2520';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY + 400, 450, 550, 0, 0, Math.PI * 2);
    ctx.fill();

    // Neck
    ctx.fillStyle = '#3a3028';
    ctx.fillRect(centerX - 80, centerY - 100, 160, 250);

    // Head shape
    ctx.fillStyle = '#4a3c32';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY - 200, 280, 340, 0, 0, Math.PI * 2);
    ctx.fill();

    // Face - realistic skin tone with lighting
    const faceGradient = ctx.createRadialGradient(centerX - 50, centerY - 250, 50, centerX, centerY - 180, 350);
    faceGradient.addColorStop(0, '#c8a882');
    faceGradient.addColorStop(0.5, '#b89968');
    faceGradient.addColorStop(1, '#8a6f4d');
    ctx.fillStyle = faceGradient;
    ctx.beginPath();
    ctx.ellipse(centerX, centerY - 200, 260, 320, 0, 0, Math.PI * 2);
    ctx.fill();

    // Skin texture simulation - subtle dots for pores
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    for (let i = 0; i < 2000; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.random() * 250;
      const x = centerX + Math.cos(angle) * distance;
      const y = centerY - 200 + Math.sin(angle) * distance * 1.2;
      ctx.beginPath();
      ctx.arc(x, y, Math.random() * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Stubble
    ctx.fillStyle = 'rgba(40, 30, 25, 0.3)';
    for (let i = 0; i < 800; i++) {
      const angle = Math.random() * Math.PI * 0.8 + Math.PI * 0.6;
      const distance = Math.random() * 200 + 100;
      const x = centerX + Math.cos(angle) * distance * 0.9;
      const y = centerY - 200 + Math.sin(angle) * distance * 1.1;
      ctx.beginPath();
      ctx.arc(x, y, Math.random() * 0.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Hair - dark brown
    ctx.fillStyle = '#2d1f1a';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY - 380, 270, 180, 0, 0, Math.PI);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(centerX - 200, centerY - 300, 100, 120, -0.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(centerX + 200, centerY - 300, 100, 120, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Neon pink felt bowler hat
    const hatCenterY = centerY - 480;

    // Hat brim
    ctx.fillStyle = '#ff1a75';
    ctx.beginPath();
    ctx.ellipse(centerX, hatCenterY + 80, 380, 100, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hat crown
    ctx.fillStyle = '#ff2d85';
    ctx.beginPath();
    ctx.ellipse(centerX, hatCenterY, 260, 140, 0, 0, Math.PI);
    ctx.fill();
    ctx.fillRect(centerX - 260, hatCenterY, 520, 80);

    // Hat highlights (felt texture with soft reflections)
    const hatHighlight = ctx.createRadialGradient(centerX - 80, hatCenterY - 40, 0, centerX - 80, hatCenterY - 40, 150);
    hatHighlight.addColorStop(0, 'rgba(255, 120, 180, 0.6)');
    hatHighlight.addColorStop(1, 'rgba(255, 120, 180, 0)');
    ctx.fillStyle = hatHighlight;
    ctx.beginPath();
    ctx.ellipse(centerX - 80, hatCenterY - 20, 120, 80, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Gaming headset - black over-ear
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 35;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(centerX, centerY - 350, 300, 0.3, Math.PI - 0.3);
    ctx.stroke();

    // Ear cups
    ctx.fillStyle = '#0d0d0d';
    ctx.beginPath();
    ctx.ellipse(centerX - 260, centerY - 180, 80, 100, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(centerX + 260, centerY - 180, 80, 100, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Ear cup details (RGB accent)
    ctx.strokeStyle = '#00ffff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(centerX - 260, centerY - 180, 60, 80, -0.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(centerX + 260, centerY - 180, 60, 80, 0.2, 0, Math.PI * 2);
    ctx.stroke();

    // Boom microphone - slim
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(centerX - 260, centerY - 140);
    ctx.lineTo(centerX - 320, centerY - 60);
    ctx.lineTo(centerX - 340, centerY - 30);
    ctx.stroke();

    ctx.fillStyle = '#1a1a1a';
    ctx.beginPath();
    ctx.arc(centerX - 340, centerY - 20, 18, 0, Math.PI * 2);
    ctx.fill();

    // Eyes - focused expression
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(centerX - 100, centerY - 240, 35, 25, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(centerX + 100, centerY - 240, 35, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#3d2817';
    ctx.beginPath();
    ctx.arc(centerX - 95, centerY - 240, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(centerX + 105, centerY - 240, 20, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(centerX - 92, centerY - 238, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(centerX + 108, centerY - 238, 12, 0, Math.PI * 2);
    ctx.fill();

    // Eye highlights
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(centerX - 88, centerY - 244, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(centerX + 112, centerY - 244, 5, 0, Math.PI * 2);
    ctx.fill();

    // Eyebrows
    ctx.fillStyle = '#2d1f1a';
    ctx.beginPath();
    ctx.ellipse(centerX - 100, centerY - 290, 60, 12, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(centerX + 100, centerY - 290, 60, 12, 0.1, 0, Math.PI * 2);
    ctx.fill();

    // Nose
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - 260);
    ctx.lineTo(centerX - 5, centerY - 140);
    ctx.stroke();

    ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
    ctx.beginPath();
    ctx.ellipse(centerX - 20, centerY - 130, 12, 8, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(centerX + 20, centerY - 130, 12, 8, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Mouth - small confident smile
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(centerX, centerY - 60, 60, 0.2, Math.PI - 0.2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(200, 100, 100, 0.4)';
    ctx.beginPath();
    ctx.arc(centerX, centerY - 60, 58, 0.2, Math.PI - 0.2);
    ctx.fill();

    // Lighting effects - monitor glow on face
    const monitorReflection = ctx.createLinearGradient(centerX - 260, centerY - 400, centerX - 100, centerY);
    monitorReflection.addColorStop(0, 'rgba(100, 150, 255, 0.15)');
    monitorReflection.addColorStop(1, 'rgba(100, 150, 255, 0)');
    ctx.fillStyle = monitorReflection;
    ctx.beginPath();
    ctx.ellipse(centerX - 130, centerY - 200, 150, 250, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Rim light on right edge
    const rimReflection = ctx.createLinearGradient(centerX + 100, centerY - 400, centerX + 260, centerY);
    rimReflection.addColorStop(0, 'rgba(255, 200, 100, 0.2)');
    rimReflection.addColorStop(1, 'rgba(255, 200, 100, 0)');
    ctx.fillStyle = rimReflection;
    ctx.beginPath();
    ctx.ellipse(centerX + 180, centerY - 200, 120, 280, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Photographic grain
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
      const grain = (Math.random() - 0.5) * 8;
      data[i] += grain;
      data[i + 1] += grain;
      data[i + 2] += grain;
    }
    ctx.putImageData(imageData, 0, 0);

    // Vignette effect
    const vignette = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, 0, canvas.width / 2, canvas.height / 2, canvas.width * 0.7);
    vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vignette.addColorStop(1, 'rgba(0, 0, 0, 0.4)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

  }, []);

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#000',
      overflow: 'hidden',
    }}>
      <canvas
        ref={canvasRef}
        style={{
          maxWidth: '100%',
          maxHeight: '100%',
          width: 'auto',
          height: 'auto',
        }}
      />
    </div>
  );
}
