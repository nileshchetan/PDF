/**
 * Utility to generate realistic sample test images as real browser File objects.
 * Useful for demo testing, verifying JPEG/PNG/WebP, portrait/landscape, and high-res files.
 */

export interface SampleImageConfig {
  name: string;
  width: number;
  height: number;
  type: 'image/jpeg' | 'image/png';
  title: string;
  subtitle: string;
  bgGradient: [string, string];
  accentColor: string;
}

const SAMPLE_CONFIGS: SampleImageConfig[] = [
  {
    name: 'document_scan_01.jpg',
    width: 1200,
    height: 1600,
    type: 'image/jpeg',
    title: 'INVOICE & SPECIFICATION',
    subtitle: 'Doc Ref #INV-2026-9042 • Client Alpha',
    bgGradient: ['#ffffff', '#f8fafc'],
    accentColor: '#2563eb',
  },
  {
    name: 'landscape_mountain_02.jpg',
    width: 1920,
    height: 1080,
    type: 'image/jpeg',
    title: 'ALPINE PANORAMA',
    subtitle: 'High-Res Landscape • 1920x1080 True Color',
    bgGradient: ['#0f172a', '#1e3a8a'],
    accentColor: '#38bdf8',
  },
  {
    name: 'vector_chart_diagram_03.png',
    width: 1400,
    height: 1000,
    type: 'image/png',
    title: 'QUARTERLY PERFORMANCE',
    subtitle: 'Lossless PNG with Alpha Transparency',
    bgGradient: ['#f0fdf4', '#dcfce7'],
    accentColor: '#16a34a',
  },
  {
    name: 'mobile_portrait_shot_04.jpg',
    width: 1080,
    height: 1920,
    type: 'image/jpeg',
    title: 'EDITORIAL PORTRAIT',
    subtitle: 'Vertical 9:16 Mobile Aspect Ratio',
    bgGradient: ['#3b0764', '#581c87'],
    accentColor: '#f43f5e',
  },
  {
    name: 'product_architecture_05.png',
    width: 1280,
    height: 800,
    type: 'image/png',
    title: 'SYSTEM TOPOLOGY',
    subtitle: 'Detailed Schema • Crisp Vector Lines',
    bgGradient: ['#f8fafc', '#e2e8f0'],
    accentColor: '#6366f1',
  },
  {
    name: 'receipt_archive_06.jpg',
    width: 1000,
    height: 1400,
    type: 'image/jpeg',
    title: 'EXPENSE RECEIPT',
    subtitle: 'Verified Audit Log • High Clarity',
    bgGradient: ['#fffbeb', '#fef3c7'],
    accentColor: '#d97706',
  },
];

export async function createSampleImageFiles(count: number = 4): Promise<File[]> {
  const selected = SAMPLE_CONFIGS.slice(0, Math.min(count, SAMPLE_CONFIGS.length));
  const files: File[] = [];

  for (const cfg of selected) {
    const canvas = document.createElement('canvas');
    canvas.width = cfg.width;
    canvas.height = cfg.height;
    const ctx = canvas.getContext('2d');

    if (!ctx) continue;

    // Draw background gradient
    const grad = ctx.createLinearGradient(0, 0, cfg.width, cfg.height);
    grad.addColorStop(0, cfg.bgGradient[0]);
    grad.addColorStop(1, cfg.bgGradient[1]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, cfg.width, cfg.height);

    // Subtle decorative grid / shapes
    ctx.strokeStyle = cfg.type === 'image/png' ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 2;
    for (let x = 0; x < cfg.width; x += 100) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, cfg.height);
      ctx.stroke();
    }
    for (let y = 0; y < cfg.height; y += 100) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(cfg.width, y);
      ctx.stroke();
    }

    // Modern card block
    const pad = Math.round(cfg.width * 0.08);
    const cardW = cfg.width - pad * 2;
    const cardH = cfg.height - pad * 2;

    ctx.fillStyle = cfg.bgGradient[0] === '#ffffff' ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.08)';
    ctx.strokeStyle = cfg.accentColor;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(pad, pad, cardW, cardH, 24);
    ctx.fill();
    ctx.stroke();

    // Accent header badge
    ctx.fillStyle = cfg.accentColor;
    ctx.beginPath();
    ctx.roundRect(pad + 40, pad + 40, 160, 36, 8);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('SAMPLE IMAGE', pad + 56, pad + 64);

    // Title
    ctx.fillStyle = cfg.bgGradient[0] === '#ffffff' || cfg.bgGradient[0] === '#f0fdf4' || cfg.bgGradient[0] === '#fffbeb' ? '#0f172a' : '#ffffff';
    ctx.font = `bold ${Math.round(cfg.width * 0.045)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText(cfg.title, pad + 40, pad + 150);

    // Subtitle
    ctx.fillStyle = cfg.bgGradient[0] === '#ffffff' || cfg.bgGradient[0] === '#f0fdf4' || cfg.bgGradient[0] === '#fffbeb' ? '#64748b' : '#94a3b8';
    ctx.font = `500 ${Math.round(cfg.width * 0.024)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText(cfg.subtitle, pad + 40, pad + 200);

    // Resolution info badge
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillStyle = cfg.accentColor;
    ctx.fillText(`${cfg.width} × ${cfg.height} px • ${cfg.type.toUpperCase()}`, pad + 40, cfg.height - pad - 40);

    const blob = await new Promise<Blob | null>((res) =>
      canvas.toBlob(res, cfg.type, cfg.type === 'image/jpeg' ? 0.95 : undefined)
    );

    if (blob) {
      const file = new File([blob], cfg.name, { type: cfg.type, lastModified: Date.now() });
      files.push(file);
    }
  }

  return files;
}
