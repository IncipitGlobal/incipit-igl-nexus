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
    
    // Set up colors
    const primaryColor = [59, 130, 246]; // Blue
    const textColor = [31, 41, 55]; // Dark gray
    const lightGray = [243, 244, 246];

    // Header section with gradient-like background
    pdf.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    pdf.rect(0, 0, pageWidth, 40, 'F');

    // Certificate title
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(28);
    pdf.setFont('helvetica', 'bold');
    pdf.text('INTELLECTUAL PROPERTY CERTIFICATE', pageWidth / 2, 25, { align: 'center' });

    // Certificate number and status badge
    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Certificate No: ${certificate.certificateNumber}`, 20, 50);
    
    // Status badge
    const statusColor = this.getStatusColor(certificate.status);
    pdf.setFillColor(parseInt(statusColor.slice(1, 3), 16), 
                     parseInt(statusColor.slice(3, 5), 16), 
                     parseInt(statusColor.slice(5, 7), 16));
    pdf.roundedRect(pageWidth - 40, 45, 25, 8, 2, 2, 'F');
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(10);
    pdf.text(certificate.status.toUpperCase(), pageWidth - 27.5, 50, { align: 'center' });

    // Main content area
    pdf.setTextColor(textColor[0], textColor[1], textColor[2]);
    let currentY = 70;

    // Title section
    pdf.setFontSize(22);
    pdf.setFont('helvetica', 'bold');
    pdf.text(certificate.title, 20, currentY);
    currentY += 15;

    // Type and category
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Type: ${certificate.type}`, 20, currentY);
    pdf.text(`Categories: ${certificate.categories.join(', ')}`, 20, currentY + 8);
    currentY += 25;

    // Description box
    pdf.setFillColor(lightGray[0], lightGray[1], lightGray[2]);
    pdf.rect(20, currentY, pageWidth - 40, 30, 'F');
    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'normal');
    
    // Wrap description text
    const descriptionLines = pdf.splitTextToSize(certificate.description, pageWidth - 50);
    pdf.text(descriptionLines, 25, currentY + 8);
    currentY += 40;

    // Details section
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Certificate Details', 20, currentY);
    currentY += 10;

    pdf.setFontSize(11);
    pdf.setFont('helvetica', 'normal');
    
    const details = [
      ['Applicant:', certificate.applicant],
      ['Country:', certificate.country],
      ['Filed Date:', this.formatDate(certificate.filedDate)],
      ...(certificate.approvedDate ? [['Approved Date:', this.formatDate(certificate.approvedDate)]] : []),
      ...(certificate.mintedDate ? [['Minted Date:', this.formatDate(certificate.mintedDate)]] : []),
      ...(certificate.validUntil ? [['Valid Until:', this.formatDate(certificate.validUntil)]] : [])
    ];

    details.forEach(([label, value]) => {
      pdf.setFont('helvetica', 'bold');
      pdf.text(label, 20, currentY);
      pdf.setFont('helvetica', 'normal');
      pdf.text(value, 70, currentY);
      currentY += 7;
    });

    // Security section
    if (certificate.verificationHash || certificate.digitalSignature) {
      currentY += 10;
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Security Information', 20, currentY);
      currentY += 10;

      pdf.setFontSize(11);
      if (certificate.verificationHash) {
        pdf.setFont('helvetica', 'bold');
        pdf.text('Verification Hash:', 20, currentY);
        pdf.setFont('helvetica', 'normal');
        pdf.text(certificate.verificationHash, 20, currentY + 7);
        currentY += 14;
      }

      if (certificate.digitalSignature) {
        pdf.setFont('helvetica', 'bold');
        pdf.text('Digital Signature:', 20, currentY);
        pdf.setFont('helvetica', 'normal');
        pdf.text(certificate.digitalSignature, 20, currentY + 7);
        currentY += 14;
      }
    }

    // Footer
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'italic');
    pdf.setTextColor(100, 100, 100);
    pdf.text('This certificate is digitally generated and verified through blockchain technology.', 
             pageWidth / 2, pageHeight - 20, { align: 'center' });
    pdf.text(`Generated on: ${new Date().toLocaleDateString()}`, 
             pageWidth / 2, pageHeight - 10, { align: 'center' });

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
    pdf.text('IP PORTFOLIO REPORT', pageWidth / 2, 20, { align: 'center' });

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