import { jsPDF } from 'jspdf'
import { TEAM_CONFIG, TEAMS_ORDER } from './constants'

export function exportScriptPDF(script, scriptName = 'My BotC Script') {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const pageW = doc.internal.pageSize.getWidth()
  const pageH = doc.internal.pageSize.getHeight()
  const margin = 18

  function fillPageBackground() {
    doc.setFillColor(10, 8, 18)
    doc.rect(0, 0, pageW, pageH, 'F')
  }

  // ── Header ─────────────────────────────────────────────────────────
  fillPageBackground()

  // Title
  doc.setFontSize(22)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(240, 235, 255)
  doc.text('Blood on the Clocktower', pageW / 2, 24, { align: 'center' })

  doc.setFontSize(14)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(167, 139, 250)
  doc.text(scriptName, pageW / 2, 33, { align: 'center' })

  doc.setFontSize(9)
  doc.setTextColor(92, 82, 120)
  doc.text(`Trouble Brewing Edition  ·  Generated ${new Date().toLocaleDateString()}`, pageW / 2, 41, { align: 'center' })

  // Divider
  doc.setDrawColor(139, 92, 246)
  doc.setLineWidth(0.4)
  doc.line(margin, 46, pageW - margin, 46)

  let y = 54

  TEAMS_ORDER.forEach((team) => {
    const grouped = script.filter((r) => r.team === team)
    if (!grouped.length) return

    const cfg = TEAM_CONFIG[team]
    // Team heading
    doc.setFontSize(11)
    doc.setFont('helvetica', 'bold')
    const [r, g, b] = hexToRgb(cfg.color)
    doc.setTextColor(r, g, b)
    doc.text(`${cfg.icon}  ${cfg.label.toUpperCase()}  (${grouped.length})`, margin, y)
    y += 6

    grouped.forEach((char) => {
      if (y > 275) { doc.addPage(); fillPageBackground(); y = 20 }
      // Name
      doc.setFontSize(10)
      doc.setFont('helvetica', 'bold')
      doc.setTextColor(240, 235, 255)
      doc.text(`• ${char.name}`, margin + 2, y)
      // Ability (wrapped)
      if (char.ability) {
        doc.setFontSize(8)
        doc.setFont('helvetica', 'normal')
        doc.setTextColor(157, 148, 196)
        const lines = doc.splitTextToSize(char.ability, pageW - margin * 2 - 8)
        doc.text(lines, margin + 6, y + 4)
        y += 4 + lines.length * 4 + 3
      } else {
        y += 7
      }
    })
    y += 5
  })

  // Footer
  doc.setFontSize(8)
  doc.setTextColor(92, 82, 120)
  doc.text('Built with BotC Script Builder', pageW / 2, 290, { align: 'center' })

  doc.save(`${scriptName.replace(/\s+/g, '_')}.pdf`)
}

function hexToRgb(hex) {
  const m = hex.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i)
  return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [255, 255, 255]
}
