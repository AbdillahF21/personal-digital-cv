import { useEffect, useRef } from 'react';

export default function AmbientNetwork() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationFrameId;
    let width = 0;
    let height = 0;
    let nodes = [];
    let packets = [];
    const mouse = { x: -9999, y: -9999, active: false };

    const initScene = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Kepadatan node menyesuaikan luas layar agar tengah & tepi terisi merata
      const count = Math.max(28, Math.min(62, Math.floor((width * height) / 22000)));
      nodes = Array.from({ length: count }, (_, i) => {
        const isEmerald = i % 3 === 0;
        const isHub = i % 7 === 0; // Titik pemancar RF / Core Router
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          radius: isHub ? 3.1 : 1.9,
          isEmerald,
          isHub,
          pulsePhase: Math.random() * Math.PI * 2,
        };
      });

      // Percikan paket data mikro yang mengalir antar-node
      const packetCount = Math.floor(count * 0.45);
      packets = Array.from({ length: packetCount }, () => ({
        fromIdx: Math.floor(Math.random() * count),
        toIdx: Math.floor(Math.random() * count),
        progress: Math.random(),
        speed: 0.004 + Math.random() * 0.004,
      }));
    };

    const render = (time = 0) => {
      ctx.clearRect(0, 0, width, height);

      const maxLinkDist = width < 640 ? 135 : 175;

      // 1. Update posisi node
      if (!prefersReducedMotion) {
        for (const node of nodes) {
          node.x += node.vx;
          node.y += node.vy;

          if (node.x < -20) node.x = width + 20;
          if (node.x > width + 20) node.x = -20;
          if (node.y < -20) node.y = height + 20;
          if (node.y > height + 20) node.y = -20;
        }
      }

      // 2. Gambar garis topologi mesh antar-node terdekat
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];

        // Koneksi lembut ke kursor saat mouse bergerak
        if (mouse.active) {
          const dxm = a.x - mouse.x;
          const dym = a.y - mouse.y;
          const distM = Math.hypot(dxm, dym);
          if (distM < maxLinkDist * 1.15) {
            const alpha = (1 - distM / (maxLinkDist * 1.15)) * 0.26;
            ctx.strokeStyle = `rgba(103, 232, 249, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxLinkDist) {
            const alpha = (1 - dist / maxLinkDist) * 0.22;
            ctx.strokeStyle =
              a.isEmerald && b.isEmerald
                ? `rgba(52, 211, 153, ${alpha.toFixed(3)})`
                : `rgba(34, 211, 238, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // 3. Gambar percikan paket data mikro yang berjalan di sepanjang jalur aktif
      if (!prefersReducedMotion) {
        for (const pkt of packets) {
          const a = nodes[pkt.fromIdx];
          const b = nodes[pkt.toIdx];
          if (!a || !b) continue;

          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist > maxLinkDist || pkt.fromIdx === pkt.toIdx) {
            pkt.fromIdx = Math.floor(Math.random() * nodes.length);
            pkt.toIdx = (pkt.fromIdx + 1 + Math.floor(Math.random() * 5)) % nodes.length;
            pkt.progress = 0;
            continue;
          }

          pkt.progress += pkt.speed;
          if (pkt.progress >= 1) {
            pkt.fromIdx = pkt.toIdx;
            pkt.toIdx = (pkt.toIdx + 1 + Math.floor(Math.random() * 5)) % nodes.length;
            pkt.progress = 0;
          }

          const px = a.x + (b.x - a.x) * pkt.progress;
          const py = a.y + (b.y - a.y) * pkt.progress;

          ctx.fillStyle = a.isEmerald
            ? 'rgba(110, 231, 183, 0.75)'
            : 'rgba(165, 243, 252, 0.75)';
          ctx.beginPath();
          ctx.arc(px, py, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 4. Gambar titik node & cincin radar RF pada titik hub
      for (const node of nodes) {
        if (node.isHub) {
          const wave = (time * 0.0005 + node.pulsePhase) % 1;
          const ringRadius = 5 + wave * 18;
          const ringAlpha = (1 - wave) * 0.25;

          ctx.strokeStyle = node.isEmerald
            ? `rgba(52, 211, 153, ${ringAlpha.toFixed(3)})`
            : `rgba(34, 211, 238, ${ringAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.arc(node.x, node.y, ringRadius, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = node.isEmerald
          ? 'rgba(52, 211, 153, 0.65)'
          : 'rgba(103, 232, 249, 0.65)';
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    initScene();
    render(0);

    window.addEventListener('resize', initScene);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', initScene);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="ambient-network" aria-hidden="true">
      <div className="ambient-orb ambient-orb-one" />
      <div className="ambient-orb ambient-orb-two" />
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}