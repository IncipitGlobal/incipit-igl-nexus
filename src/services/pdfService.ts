import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface CertificateData {
  id: string;
  title: string;
  type: string;
  status: string;
  certificateNumber: string;
  description: string;
  applicant: string;
  filedDate: string;
  approvedDate?: string;
  mintedDate?: string;
  country: string;
  categories: string[];
  validUntil?: string;
  verificationHash?: string;
  digitalSignature?: string;
  ipImage?: string;
}

export class PDFService {
  private static formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  private static async loadImageAsBase64(imageUrl: string): Promise<string | null> {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(blob);
      });
    } catch (error) {
      console.error('Error loading image:', error);
      return null;
    }
  }

  private static getStatusColor(status: string): string {
    switch (status) {
      case 'minted':
        return '#10B981'; // Green
      case 'approved':
        return '#3B82F6'; // Blue
      case 'under_review':
        return '#F59E0B'; // Orange
      case 'submitted':
        return '#6B7280'; // Gray
      case 'rejected':
        return '#EF4444'; // Red
      default:
        return '#6B7280';
    }
  }

  static async generateCertificatePDF(certificate: CertificateData): Promise<void> {
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    
    // Modern color palette
    const colors = {
      primary: [34, 40, 49],     // Dark blue-gray
      secondary: [0, 173, 181],   // Teal
      accent: [238, 108, 77],     // Coral
      light: [247, 249, 250],     // Light gray
      text: [55, 65, 81],         // Dark gray
      textLight: [107, 114, 128], // Light gray text
      white: [255, 255, 255],
      success: [16, 185, 129],    // Green
      warning: [245, 158, 11],    // Amber
      error: [239, 68, 68]        // Red
    };

    // Load IP image if available
    let ipImageData: string | null = null;
    if (certificate.ipImage) {
      ipImageData = await this.loadImageAsBase64(certificate.ipImage);
    }

    // Header with gradient-like effect using multiple rectangles
    const headerHeight = 45;
    
    // Create gradient effect with multiple rectangles
    for (let i = 0; i < headerHeight; i++) {
      const opacity = 1 - (i / headerHeight) * 0.3;
      const color = colors.primary.map(c => Math.floor(c + (colors.secondary[0] - c) * (i / headerHeight)));
      pdf.setFillColor(color[0], color[1], color[2]);
      pdf.rect(0, i, pageWidth, 1, 'F');
    }

    // Header decorative elements
    pdf.setFillColor(colors.accent[0], colors.accent[1], colors.accent[2]);
    pdf.circle(pageWidth - 20, 15, 8, 'F');
    pdf.setFillColor(colors.secondary[0], colors.secondary[1], colors.secondary[2]);
    pdf.circle(15, 30, 5, 'F');

    // Certificate title with modern typography
    pdf.setTextColor(colors.white[0], colors.white[1], colors.white[2]);
    pdf.setFontSize(24);
    pdf.setFont('helvetica', 'bold');
    pdf.text('INTELLECTUAL PROPERTY', pageWidth / 2, 20, { align: 'center' });
    pdf.setFontSize(28);
    pdf.text('CERTIFICATE', pageWidth / 2, 32, { align: 'center' });

    // Certificate number and status in header
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`No. ${certificate.certificateNumber}`, 15, 42);

    // Status badge with modern design
    const statusColor = this.getStatusColor(certificate.status);
    const statusColorRGB = [
      parseInt(statusColor.slice(1, 3), 16),
      parseInt(statusColor.slice(3, 5), 16),
      parseInt(statusColor.slice(5, 7), 16)
    ];
    
    pdf.setFillColor(statusColorRGB[0], statusColorRGB[1], statusColorRGB[2]);
    pdf.roundedRect(pageWidth - 45, 36, 30, 8, 3, 3, 'F');
    pdf.setTextColor(colors.white[0], colors.white[1], colors.white[2]);
    pdf.setFontSize(9);
    pdf.setFont('helvetica', 'bold');
    pdf.text(certificate.status.toUpperCase(), pageWidth - 30, 41, { align: 'center' });

    // Main content starts
    let currentY = headerHeight + 20;

    // Left column for image and details
    const leftColumnWidth = pageWidth * 0.45;
    const rightColumnX = leftColumnWidth + 20;
    const rightColumnWidth = pageWidth - rightColumnX - 20;

    // IP Image section with modern styling
    if (ipImageData) {
      // Image container with shadow effect
      pdf.setFillColor(colors.light[0], colors.light[1], colors.light[2]);
      pdf.roundedRect(20, currentY, leftColumnWidth - 10, 60, 5, 5, 'F');
      
      // Add shadow effect
      pdf.setFillColor(0, 0, 0, 0.1);
      pdf.roundedRect(22, currentY + 2, leftColumnWidth - 10, 60, 5, 5, 'F');
      
      try {
        pdf.addImage(ipImageData, 'JPEG', 25, currentY + 5, leftColumnWidth - 20, 50);
      } catch (error) {
        console.error('Error adding image to PDF:', error);
        // Fallback: show placeholder
        pdf.setTextColor(colors.textLight[0], colors.textLight[1], colors.textLight[2]);
        pdf.setFontSize(10);
        pdf.text('IP Image', 25 + (leftColumnWidth - 20) / 2, currentY + 30, { align: 'center' });
      }
    } else {
      // Placeholder for image
      pdf.setFillColor(colors.light[0], colors.light[1], colors.light[2]);
      pdf.roundedRect(20, currentY, leftColumnWidth - 10, 60, 5, 5, 'F');
      pdf.setFillColor(colors.textLight[0], colors.textLight[1], colors.textLight[2]);
      pdf.circle(20 + (leftColumnWidth - 10) / 2, currentY + 30, 15, 'F');
      pdf.setTextColor(colors.white[0], colors.white[1], colors.white[2]);
      pdf.setFontSize(10);
      pdf.text('IP', 20 + (leftColumnWidth - 10) / 2, currentY + 32, { align: 'center' });
    }

    // Title and description in right column
    pdf.setTextColor(colors.text[0], colors.text[1], colors.text[2]);
    pdf.setFontSize(20);
    pdf.setFont('helvetica', 'bold');
    const titleLines = pdf.splitTextToSize(certificate.title, rightColumnWidth);
    pdf.text(titleLines, rightColumnX, currentY + 10);
    
    const titleHeight = titleLines.length * 7;
    let rightColumnY = currentY + 20 + titleHeight;

    // Type and categories with modern badges
    pdf.setFillColor(colors.secondary[0], colors.secondary[1], colors.secondary[2]);
    pdf.roundedRect(rightColumnX, rightColumnY, 40, 6, 2, 2, 'F');
    pdf.setTextColor(colors.white[0], colors.white[1], colors.white[2]);
    pdf.setFontSize(9);
    pdf.setFont('helvetica', 'bold');
    pdf.text(certificate.type, rightColumnX + 20, rightColumnY + 4, { align: 'center' });
    
    // Categories
    let badgeX = rightColumnX + 45;
    certificate.categories.slice(0, 2).forEach((category, index) => {
      const badgeWidth = category.length * 2 + 8;
      pdf.setFillColor(colors.accent[0], colors.accent[1], colors.accent[2]);
      pdf.roundedRect(badgeX, rightColumnY, badgeWidth, 6, 2, 2, 'F');
      pdf.setTextColor(colors.white[0], colors.white[1], colors.white[2]);
      pdf.text(category, badgeX + badgeWidth / 2, rightColumnY + 4, { align: 'center' });
      badgeX += badgeWidth + 5;
    });

    rightColumnY += 15;

    // Description with modern styling
    pdf.setTextColor(colors.textLight[0], colors.textLight[1], colors.textLight[2]);
    pdf.setFontSize(11);
    pdf.setFont('helvetica', 'normal');
    const descriptionLines = pdf.splitTextToSize(certificate.description, rightColumnWidth);
    pdf.text(descriptionLines.slice(0, 3), rightColumnX, rightColumnY);

    currentY += 80;

    // Certificate details section with modern card design
    pdf.setFillColor(colors.white[0], colors.white[1], colors.white[2]);
    pdf.setDrawColor(colors.light[0], colors.light[1], colors.light[2]);
    pdf.setLineWidth(0.5);
    pdf.roundedRect(20, currentY, pageWidth - 40, 50, 8, 8, 'FD');

    // Section title with accent line
    pdf.setFillColor(colors.secondary[0], colors.secondary[1], colors.secondary[2]);
    pdf.rect(25, currentY + 5, 3, 8, 'F');
    
    pdf.setTextColor(colors.text[0], colors.text[1], colors.text[2]);
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Certificate Details', 32, currentY + 11);

    // Details in two columns
    const detailsY = currentY + 20;
    const leftDetails = [
      ['Applicant', certificate.applicant],
      ['Country', certificate.country],
      ['Filed Date', this.formatDate(certificate.filedDate)]
    ];

    const rightDetails = [
      ...(certificate.approvedDate ? [['Approved Date', this.formatDate(certificate.approvedDate)]] : []),
      ...(certificate.mintedDate ? [['Minted Date', this.formatDate(certificate.mintedDate)]] : []),
      ...(certificate.validUntil ? [['Valid Until', this.formatDate(certificate.validUntil)]] : [])
    ];

    pdf.setFontSize(10);
    leftDetails.forEach(([label, value], index) => {
      const y = detailsY + (index * 8);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(colors.textLight[0], colors.textLight[1], colors.textLight[2]);
      pdf.text(`${label}:`, 30, y);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(colors.text[0], colors.text[1], colors.text[2]);
      pdf.text(value, 65, y);
    });

    rightDetails.forEach(([label, value], index) => {
      const y = detailsY + (index * 8);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(colors.textLight[0], colors.textLight[1], colors.textLight[2]);
      pdf.text(`${label}:`, rightColumnX, y);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(colors.text[0], colors.text[1], colors.text[2]);
      pdf.text(value, rightColumnX + 35, y);
    });

    currentY += 70;

    // Certificate Filing Statement section
    pdf.setFillColor(colors.white[0], colors.white[1], colors.white[2]);
    pdf.setDrawColor(colors.light[0], colors.light[1], colors.light[2]);
    pdf.setLineWidth(0.5);
    pdf.roundedRect(20, currentY, pageWidth - 40, 45, 8, 8, 'FD');

    // Section title with accent line
    pdf.setFillColor(colors.accent[0], colors.accent[1], colors.accent[2]);
    pdf.rect(25, currentY + 5, 3, 8, 'F');
    
    pdf.setTextColor(colors.text[0], colors.text[1], colors.text[2]);
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Certificate Filing Statement', 32, currentY + 11);

    // Filing statement text
    pdf.setFontSize(9);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(colors.textLight[0], colors.textLight[1], colors.textLight[2]);
    const filingStatement = "We hereby acknowledge the filing of the eligible work, which may represent a certificate issued by a local, national IP authority or a creative artwork, and issue this Certificate of Filing. This tamper-proof certificate confirms the ownership of the copyright, intellectual property, and trademark associated with the submitted file. It grants rights for licensing, management, monetization, optimization, banking, tokenization, and AI-related features within IP88.";
    const filingLines = pdf.splitTextToSize(filingStatement, pageWidth - 60);
    pdf.text(filingLines, 30, currentY + 20);

    currentY += 55;

    // Security section with enhanced design
    if (certificate.verificationHash || certificate.digitalSignature) {
      pdf.setFillColor(colors.light[0], colors.light[1], colors.light[2]);
      pdf.roundedRect(20, currentY, pageWidth - 40, 35, 8, 8, 'F');

      // Security icon area
      pdf.setFillColor(colors.success[0], colors.success[1], colors.success[2]);
      pdf.circle(35, currentY + 12, 8, 'F');
      pdf.setTextColor(colors.white[0], colors.white[1], colors.white[2]);
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text('🔒', 35, currentY + 15, { align: 'center' });

      pdf.setTextColor(colors.text[0], colors.text[1], colors.text[2]);
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Security & Verification', 50, currentY + 12);

      pdf.setFontSize(9);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(colors.textLight[0], colors.textLight[1], colors.textLight[2]);
      
      let securityY = currentY + 20;
      if (certificate.verificationHash) {
        pdf.text(`Hash: ${certificate.verificationHash}`, 50, securityY);
        securityY += 6;
      }
      
      if (certificate.digitalSignature) {
        pdf.text(`Signature: ${certificate.digitalSignature}`, 50, securityY);
      }
      
      currentY += 45;
    }

    // QR Code section
    pdf.setFillColor(colors.white[0], colors.white[1], colors.white[2]);
    pdf.setDrawColor(colors.light[0], colors.light[1], colors.light[2]);
    pdf.setLineWidth(0.5);
    pdf.roundedRect(20, currentY, pageWidth - 40, 30, 8, 8, 'FD');

    // QR Code (simplified pattern)
    const qrSize = 20;
    const qrX = 30;
    const qrY = currentY + 5;
    
    pdf.setFillColor(0, 0, 0);
    // Create a simple QR-like pattern
    for (let i = 0; i < 20; i++) {
      for (let j = 0; j < 20; j++) {
        if ((i + j) % 3 === 0 || (i === 0 || i === 19 || j === 0 || j === 19) || 
            (i >= 2 && i <= 7 && j >= 2 && j <= 7) || 
            (i >= 12 && i <= 17 && j >= 2 && j <= 7) ||
            (i >= 2 && i <= 7 && j >= 12 && j <= 17)) {
          pdf.rect(qrX + i, qrY + j, 1, 1, 'F');
        }
      }
    }

    // QR verification text
    pdf.setTextColor(colors.text[0], colors.text[1], colors.text[2]);
    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Verify Authenticity', qrX + qrSize + 10, currentY + 10);
    
    pdf.setFontSize(9);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(colors.textLight[0], colors.textLight[1], colors.textLight[2]);
    pdf.text('Verify authenticity at IP88.space', qrX + qrSize + 10, currentY + 18);
    pdf.text(`Certificate ID: ${certificate.id}`, qrX + qrSize + 10, currentY + 24);

    currentY += 40;

    // Modern footer
    const footerY = pageHeight - 35;
    
    // Footer background
    pdf.setFillColor(colors.primary[0], colors.primary[1], colors.primary[2]);
    pdf.rect(0, footerY, pageWidth, 35, 'F');

    // Footer text
    pdf.setTextColor(colors.white[0], colors.white[1], colors.white[2]);
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.text('This certificate is digitally verified and secured with blockchain technology.', 20, footerY + 12);
    
    pdf.setFontSize(8);
    pdf.setTextColor(200, 200, 200);
    pdf.text(`Generated on ${new Date().toLocaleDateString()} | IP88 Platform`, 20, footerY + 20);
    pdf.text('Verify authenticity at IP88.space', 20, footerY + 26);

    // Save the PDF
    pdf.save(`${certificate.certificateNumber}_${certificate.title.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`);
  }

  static async generatePortfolioPDF(certificates: CertificateData[]): Promise<void> {
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    
    // Header
    pdf.setFillColor(59, 130, 246);
    pdf.rect(0, 0, pageWidth, 30, 'F');
    
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(24);
    pdf.setFont('helvetica', 'bold');
    pdf.text('IP88 PORTFOLIO REPORT', pageWidth / 2, 20, { align: 'center' });

    // Summary
    pdf.setTextColor(31, 41, 55);
    pdf.setFontSize(16);
    pdf.text('Portfolio Summary', 20, 50);
    
    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Total Assets: ${certificates.length}`, 20, 65);
    
    const statusCounts = certificates.reduce((acc, cert) => {
      acc[cert.status] = (acc[cert.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    let y = 75;
    Object.entries(statusCounts).forEach(([status, count]) => {
      pdf.text(`${status.charAt(0).toUpperCase() + status.slice(1)}: ${count}`, 20, y);
      y += 7;
    });

    // Certificate list
    y += 15;
    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Certificate Details', 20, y);
    y += 10;

    certificates.forEach((cert, index) => {
      if (y > pageHeight - 30) {
        pdf.addPage();
        y = 20;
      }

      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text(`${index + 1}. ${cert.title}`, 20, y);
      y += 7;
      
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(10);
      pdf.text(`Type: ${cert.type} | Status: ${cert.status} | Filed: ${this.formatDate(cert.filedDate)}`, 25, y);
      y += 5;
      
      const descLines = pdf.splitTextToSize(cert.description, pageWidth - 30);
      pdf.text(descLines.slice(0, 2), 25, y); // Limit to 2 lines
      y += 15;
    });

    // Footer
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'italic');
    pdf.setTextColor(100, 100, 100);
    pdf.text(`Generated on: ${new Date().toLocaleDateString()}`, 
             pageWidth / 2, pageHeight - 10, { align: 'center' });

    pdf.save(`IP_Portfolio_Report_${new Date().toISOString().split('T')[0]}.pdf`);
  }
}