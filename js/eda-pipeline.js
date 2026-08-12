/* ==========================================================================
   INTERACTIVE EDA Q-FLOW ASIC PIPELINE INSPECTOR
   Interactive inspection of RTL-to-GDSII digital VLSI backend workflow
   ========================================================================== */

(function() {
  const detailBox = document.getElementById('edaStageDetail');
  const stageBtns = document.querySelectorAll('.eda-step-btn');

  if (!detailBox || !stageBtns.length) return;

  const stageData = {
    1: {
      name: "01 // VERILOG RTL & PREPARATION",
      tool: "Qflow / Shell Prep",
      desc: "Initial project setup and verification of top-level Verilog RTL source (e.g. SPI controller). Configures technology library (osu018 standard cells) and generates flow execution scripts.",
      deliverable: "Project Environment & RTL Parse Log"
    },
    2: {
      name: "02 // LOGIC SYNTHESIS",
      tool: "Yosys + ABC",
      desc: "Transforms high-level Verilog hardware description code into a gate-level netlist using standard logic gates from the technology library. Optimizes boolean logic and maps cells for area/delay efficiency.",
      deliverable: "spi_top.synth.v (Gate-Level Netlist)"
    },
    3: {
      name: "03 // FLOORPLANNING & PLACEMENT",
      tool: "Graywolf",
      desc: "Determines exact physical layout positions of standard cells (gates, flip-flops) on silicon grid based on net connectivity. Configures initial density, power stripes, and I/O pin placement.",
      deliverable: "Standard Cell Placement Layout Grid"
    },
    4: {
      name: "04 // STATIC TIMING ANALYSIS (PRE-ROUTE)",
      tool: "Vesta STA",
      desc: "Evaluates worst-case and best-case signal propagation delays across logic paths prior to routing. Ensures clock setup and hold timing constraints are met based on wire-load models.",
      deliverable: "Timing Slack & Critical Path Report"
    },
    5: {
      name: "05 // DETAILED ROUTING",
      tool: "Qrouter",
      desc: "Establishes physical metal interconnections (Metal1, Metal2, etc.) between placed standard cell pins. Minimizes wire length, via count, and routing congestion while adhering to spacing rules.",
      deliverable: "Multi-Layer Metal Interconnect Route"
    },
    6: {
      name: "06 // POST-ROUTE STA & MIGRATION",
      tool: "Magic & Vesta",
      desc: "Re-evaluates static timing analysis using actual extracted parasitic capacitances and resistance from routed metal traces. Magic generates SPICE netlist for post-layout validation.",
      deliverable: "Post-Route Parasitic SPICE Netlist"
    },
    7: {
      name: "07 // DRC & LVS VERIFICATION",
      tool: "Magic (DRC) + Netgen (LVS)",
      desc: "Design Rule Check (DRC) validates layout geometry against foundry process constraints (min width/spacing). Layout vs. Schematic (LVS) compares extracted layout netlist with golden RTL netlist.",
      deliverable: "Clean DRC Report & LVS Match Sign-off"
    },
    8: {
      name: "08 // GDSII EXPORT & TAPE-OUT",
      tool: "Magic GDS Export",
      desc: "Final formal sign-off. Converts verified physical layout geometry into Graphic Data System II (GDSII) binary format—the standard blueprint submitted to semiconductor foundry for silicon fabrication.",
      deliverable: "spi_top.gds (Foundry-Ready Blueprint)"
    }
  };

  stageBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const step = this.getAttribute('data-step');
      stageBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      const data = stageData[step];
      if (data) {
        detailBox.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <div style="font-family:var(--font-mono); font-size:0.95rem; font-weight:600; color:var(--text-main);">${data.name}</div>
            <span class="eda-tool-badge">TOOL: ${data.tool}</span>
          </div>
          <p style="color:var(--text-muted); font-size:0.88rem; line-height:1.5; margin-bottom:12px;">${data.desc}</p>
          <div style="font-family:var(--font-mono); font-size:0.75rem; color:var(--signal-cyan);">
            ➜ DELIVERABLE: <span style="color:var(--text-main);">${data.deliverable}</span>
          </div>
        `;
      }
    });
  });
})();
