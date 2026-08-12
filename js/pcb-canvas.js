/* ==========================================================================
   INTERACTIVE SEMICONDUCTOR PCB CANVAS VISUALIZER
   Real-time canvas rendering subtle IC copper traces, vias, and signal pulses
   ========================================================================== */

(function() {
  const canvas = document.getElementById('pcbCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let mouse = { x: -1000, y: -1000 };

  function resize() {
    const parent = canvas.parentElement;
    width = canvas.width = parent.clientWidth;
    height = canvas.height = parent.clientHeight - 36; // minus header bar
    initNodes();
  }

  // Pre-calculated node net matrix
  let nodes = [];
  let traces = [];

  function initNodes() {
    nodes = [];
    traces = [];
    const cols = Math.floor(width / 64);
    const rows = Math.floor(height / 64);

    for (let i = 0; i <= cols; i++) {
      for (let j = 0; j <= rows; j++) {
        // Randomly place IC vias & nodes
        if (Math.random() > 0.45) {
          nodes.push({
            x: i * 64 + (Math.random() * 12 - 6),
            y: j * 64 + (Math.random() * 12 - 6),
            radius: Math.random() > 0.8 ? 3.5 : 2,
            active: false,
            pulse: 0
          });
        }
      }
    }

    // Generate PCB orthogonal signal traces connecting nodes
    for (let i = 0; i < nodes.length; i++) {
      const n1 = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const n2 = nodes[j];
        const dx = Math.abs(n1.x - n2.x);
        const dy = Math.abs(n1.y - n2.y);

        // Only connect neighboring grid nodes
        if ((dx < 80 && dy < 20) || (dy < 80 && dx < 20)) {
          if (Math.random() > 0.6) {
            traces.push({
              n1: n1,
              n2: n2,
              midX: dx > dy ? (n1.x + n2.x) / 2 : n1.x,
              midY: dx > dy ? n1.y : (n1.y + n2.y) / 2
            });
          }
        }
      }
    }
  }

  // Mouse interaction
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  canvas.addEventListener('mouseleave', () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  let time = 0;

  function render() {
    time += 0.02;
    ctx.clearRect(0, 0, width, height);

    // Draw background IC die footprint block
    ctx.strokeStyle = 'rgba(30, 38, 51, 0.4)';
    ctx.lineWidth = 1;

    // Draw Traces
    for (let i = 0; i < traces.length; i++) {
      const t = traces[i];
      const distToMouse = Math.hypot(mouse.x - t.midX, mouse.y - t.midY);
      const isLit = distToMouse < 90;

      ctx.beginPath();
      ctx.moveTo(t.n1.x, t.n1.y);
      ctx.lineTo(t.midX, t.midY);
      ctx.lineTo(t.n2.x, t.n2.y);

      if (isLit) {
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.6)';
        ctx.lineWidth = 1.8;
      } else {
        ctx.strokeStyle = 'rgba(42, 54, 74, 0.5)';
        ctx.lineWidth = 1;
      }
      ctx.stroke();
    }

    // Draw Nodes / Vias
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const dist = Math.hypot(mouse.x - n.x, mouse.y - n.y);
      const isNear = dist < 80;

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);

      if (isNear) {
        ctx.fillStyle = '#00e5ff';
        ctx.shadowColor = '#00e5ff';
        ctx.shadowBlur = 8;
      } else {
        ctx.fillStyle = '#2a364a';
        ctx.shadowBlur = 0;
      }
      ctx.fill();
    }
    ctx.shadowBlur = 0;

    // Draw IC Micro-Chip Outline in Center
    const chipW = 140;
    const chipH = 140;
    const chipX = (width - chipW) / 2;
    const chipY = (height - chipH) / 2;

    ctx.fillStyle = 'rgba(13, 17, 23, 0.95)';
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.fillRect(chipX, chipY, chipW, chipH);
    ctx.strokeRect(chipX, chipY, chipW, chipH);

    // IC Pins
    ctx.fillStyle = '#ffb703';
    const numPins = 6;
    for (let p = 0; p < numPins; p++) {
      const offset = (chipW / (numPins + 1)) * (p + 1);
      // Top & Bottom pins
      ctx.fillRect(chipX + offset - 2, chipY - 6, 4, 6);
      ctx.fillRect(chipX + offset - 2, chipY + chipH, 4, 6);
      // Left & Right pins
      ctx.fillRect(chipX - 6, chipY + offset - 2, 6, 4);
      ctx.fillRect(chipX + chipW, chipY + offset - 2, 6, 4);
    }

    // Chip Label text
    ctx.fillStyle = '#00e5ff';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('STM32F407', chipX + chipW / 2, chipY + chipH / 2 - 8);
    ctx.fillStyle = '#8b9bb0';
    ctx.fillText('Cortex-M4', chipX + chipW / 2, chipY + chipH / 2 + 10);
    ctx.fillText('168 MHz', chipX + chipW / 2, chipY + chipH / 2 + 24);

    requestAnimationFrame(render);
  }

  window.addEventListener('resize', resize);
  resize();
  render();
})();
