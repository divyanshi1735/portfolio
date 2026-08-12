/* ==========================================================================
   INTERACTIVE STM32 UART PACKET FRAMING VISUALIZER
   Simulates bare-metal UART 128-byte packet framing & checksum verification
   ========================================================================== */

(function() {
  const inspector = document.getElementById('packetInspector');
  const chunks = document.querySelectorAll('.packet-chunk');
  
  if (!inspector || !chunks.length) return;

  const fieldDescriptions = {
    header: {
      title: "PROTOCOL HEADER [0xAA 0x55]",
      detail: "2-byte synchronization preamble. Used by the STM32 bootloader ISR to detect start of transmission frame at 115200 baud.",
      hex: "0xAA 0x55"
    },
    len: {
      title: "PAYLOAD LENGTH [128 BYTES]",
      detail: "Specifies exact payload size per packet. Optimized 128-byte framing balance between SRAM buffer footprint (1.3 KB bootloader) and transfer throughput.",
      hex: "0x80 (128)"
    },
    addr: {
      title: "FLASH DESTINATION ADDRESS",
      detail: "32-bit Flash memory pointer inside STM32F407 sector (e.g. 0x08008000 for Application Sector 2). Bootloader verifies address bounds before write.",
      hex: "0x08008000"
    },
    payload: {
      title: "FIRMWARE BINARY PAYLOAD",
      detail: "Raw compiled ARM Cortex-M4 machine code. Sent from Python flashing utility to STM32 bootloader memory staging buffer.",
      hex: "[128 BYTES DATA]"
    },
    crc: {
      title: "CHECKSUM / CRC16",
      detail: "16-bit CRC algorithm calculated across payload. Bootloader computes local CRC and compares to incoming packet CRC before flashing.",
      hex: "0xE4A9"
    },
    ack: {
      title: "ACK / NAK RECOVERY SIGNAL",
      detail: "Bootloader returns 0x79 (ACK) if CRC passes & write succeeds, or 0x1F (NAK) to request automated retransmission. Delivers 97%+ transfer efficiency.",
      hex: "0x79 (ACK)"
    }
  };

  chunks.forEach(chunk => {
    chunk.addEventListener('click', function() {
      const type = this.getAttribute('data-field');
      chunks.forEach(c => c.classList.remove('active'));
      this.classList.add('active');

      const info = fieldDescriptions[type];
      if (info) {
        inspector.innerHTML = `
          <div class="title">${info.title} &nbsp;|&nbsp; Value: <span style="color:#ffb703">${info.hex}</span></div>
          <div>${info.detail}</div>
        `;
      }
    });
  });
})();
