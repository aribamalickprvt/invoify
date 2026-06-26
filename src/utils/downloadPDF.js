import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export async function downloadPDF(elementId, filename = 'invoice.pdf') {
  const element = document.getElementById(elementId)
  if (!element) {
    console.error('Preview element not found')
    return
  }

  // Temporarily expand element so nothing is clipped
  const originalOverflow = element.style.overflow
  element.style.overflow = 'visible'

  try {
    const canvas = await html2canvas(element, {
      scale: 2,           // Retina quality
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight,
    })

    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    })

    const pageWidth = pdf.internal.pageSize.getWidth()   // 210mm
    const pageHeight = pdf.internal.pageSize.getHeight() // 297mm

    const imgWidth = pageWidth
    const imgHeight = (canvas.height * imgWidth) / canvas.width

    // If content exceeds one page, scale it down to fit
    if (imgHeight <= pageHeight) {
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight)
    } else {
      // Multi-page support
      let yPosition = 0
      let remainingHeight = imgHeight

      while (remainingHeight > 0) {
        pdf.addImage(imgData, 'PNG', 0, -yPosition, imgWidth, imgHeight)
        remainingHeight -= pageHeight
        yPosition += pageHeight
        if (remainingHeight > 0) pdf.addPage()
      }
    }

    pdf.save(filename)
  } finally {
    element.style.overflow = originalOverflow
  }
}
