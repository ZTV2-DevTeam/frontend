export interface CrewRosterPrintMember {
  name: string
  role: string
  className: string
}

export interface CrewRosterPrintData {
  sessionName: string
  date: string
  time: string
  location: string
  stabName?: string
  members: CrewRosterPrintMember[]
}

const escapeHtml = (value: string) => value
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')

/** Opens a print-ready sign-in sheet; the browser can save the sheet as a PDF. */
export function printCrewRoster(data: CrewRosterPrintData): boolean {
  if (typeof window === 'undefined') return false

  const printWindow = window.open('', '_blank')
  if (!printWindow) return false

  const rows = data.members.map((member, index) => `
    <tr>
      <td class="number">${index + 1}.</td>
      <td>${escapeHtml(member.name)}</td>
      <td>${escapeHtml(member.role)}</td>
      <td>${escapeHtml(member.className)}</td>
      <td class="signature"><span></span></td>
    </tr>
  `).join('')

  const stab = data.stabName
    ? `<div><strong>Stáb:</strong> ${escapeHtml(data.stabName)}</div>`
    : ''

  const html = `<!doctype html>
    <html lang="hu">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>${escapeHtml(`${data.sessionName} - stáblista`)}</title>
        <style>
          @page { size: A4 portrait; margin: 12mm; }
          * { box-sizing: border-box; }
          body { margin: 0; color: #111; font: 10pt Arial, Helvetica, sans-serif; }
          h1 { margin: 0 0 4mm; font-size: 19pt; }
          .meta { display: grid; grid-template-columns: 1fr 1fr; gap: 2mm 8mm; margin-bottom: 5mm; }
          table { width: 100%; border-collapse: collapse; table-layout: fixed; }
          thead { display: table-header-group; }
          tr { break-inside: avoid; }
          th, td { border: 1px solid #444; padding: 1.5mm 2mm; text-align: left; vertical-align: middle; font-size: 9pt; }
          th { background: #eee; }
          .number { width: 7%; text-align: center; }
          .name { width: 30%; }
          .role { width: 23%; }
          .class { width: 14%; }
          .signature { width: 26%; }
          .signature span { display: block; height: 5mm; }
          .count { margin-top: 3mm; text-align: right; font-size: 9pt; }
          @media screen {
            body { max-width: 210mm; margin: 12mm auto; padding: 10mm; box-shadow: 0 0 8px #bbb; }
          }
        </style>
      </head>
      <body>
        <h1>KaCsa – stáblista</h1>
        <div class="meta">
          <div><strong>Összejátszás:</strong> ${escapeHtml(data.sessionName)}</div>
          <div><strong>Dátum:</strong> ${escapeHtml(data.date)}</div>
          <div><strong>Időpont:</strong> ${escapeHtml(data.time)}</div>
          <div><strong>Helyszín:</strong> ${escapeHtml(data.location)}</div>
          ${stab}
        </div>
        <table>
          <thead>
            <tr>
              <th class="number">#</th>
              <th class="name">Név</th>
              <th class="role">Szerepkör</th>
              <th class="class">Osztály</th>
              <th class="signature">Aláírás</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <div class="count">Összesen: ${data.members.length} fő</div>
      </body>
    </html>`

  try {
    printWindow.document.open()
    printWindow.document.write(html)
    printWindow.document.close()
    printWindow.opener = null
    printWindow.focus()
    printWindow.print()
    return true
  } catch (error) {
    printWindow.close()
    console.error('Failed to open printable crew roster:', error)
    return false
  }
}
