import { jsPDF } from 'jspdf';
import { PERSONAL_INFO, WORK_EXPERIENCES, EDUCATION_LIST, CERTIFICATIONS, CASE_STUDIES } from '../data/portfolioData';

/**
 * Generates an ATS-compliant, vector-formatted PDF resume and triggers a direct browser download.
 */
export const generateAndDownloadResumePdf = (filename: string = 'Raj_Kumar_Saw_Resume.pdf'): void => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;
  let y = 18;

  // Helper to add horizontal divider line
  const addDivider = (currY: number) => {
    doc.setDrawColor(200, 205, 215);
    doc.setLineWidth(0.3);
    doc.line(margin, currY, pageWidth - margin, currY);
    return currY + 4;
  };

  // Helper for section headings
  const addSectionHeader = (title: string, currY: number) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(20, 35, 60);
    doc.text(title.toUpperCase(), margin, currY);
    return addDivider(currY + 2);
  };

  // Check page overflow
  const checkPageBreak = (neededHeight: number) => {
    if (y + neededHeight > 280) {
      doc.addPage();
      y = 15;
    }
  };

  // 1. Header (Name & Contact)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(15, 23, 42); // slate-900
  doc.text(PERSONAL_INFO.name.toUpperCase(), margin, y);
  y += 6;

  // Title / Target Role
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(8, 145, 178); // cyan-700
  doc.text('SOFTWARE ENGINEER | DATA SCIENCE ANALYST | AI ENGINEER', margin, y);
  y += 5.5;

  // Contact Info
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105); // slate-600
  const contactLine = `${PERSONAL_INFO.location}  |  ${PERSONAL_INFO.phone}  |  ${PERSONAL_INFO.email}  |  LinkedIn: in/rajkumarsaw  |  GitHub: rajkumarsaw`;
  doc.text(contactLine, margin, y);
  y += 6;

  // 2. Professional Summary
  y = addSectionHeader('Professional Summary', y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(30, 41, 59);
  const summaryLines = doc.splitTextToSize(
    'Versatile Software Engineer, Data Science Analyst, and AI Engineer with hands-on experience in Python, SQL, machine learning, analytics engineering, LLM applications, and production data systems. Proven expertise in data preprocessing, feature engineering, predictive modeling, statistical analysis, RAG, Text-to-SQL, data quality, metrics engineering, and A/B experimentation.',
    contentWidth
  );
  doc.text(summaryLines, margin, y);
  y += summaryLines.length * 4.2 + 3;

  // 3. Technical Skills
  y = addSectionHeader('Technical Skills', y);
  const skillsList = [
    { label: 'Programming & Databases:', val: 'Python, SQL, MySQL, SQLite, TypeScript, JavaScript, Node.js, Express' },
    { label: 'Machine Learning & Data Science:', val: 'Scikit-learn, XGBoost, Pandas, NumPy, Feature Engineering, EDA, Predictive Modeling' },
    { label: 'Generative AI & LLMs:', val: 'Ollama, RAG, Text-to-SQL, Agent Orchestration, Local LLM Workflows, AST Validation, Prompt Engineering' },
    { label: 'MLOps & Data Engineering:', val: 'Feast Feature Store, ML Pipelines, ETL, Data Transformation, Data Quality, Metrics Engineering, Git, Docker' },
    { label: 'Analytics & BI:', val: 'Power BI, Excel, Power Query, Data Visualization, Statistical Testing, A/B Testing (Z-tests, Welch\'s t-test)' },
  ];

  skillsList.forEach((sk) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(20, 35, 60);
    doc.text(`• ${sk.label}`, margin, y);
    
    const labelWidth = doc.getTextWidth(`• ${sk.label} `);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    const valLines = doc.splitTextToSize(sk.val, contentWidth - labelWidth);
    doc.text(valLines, margin + labelWidth, y);
    y += Math.max(valLines.length * 4, 4.5);
  });
  y += 2;

  // 4. Work Experience
  checkPageBreak(35);
  y = addSectionHeader('Work Experience', y);

  WORK_EXPERIENCES.forEach((exp) => {
    checkPageBreak(25);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(`${exp.company} — ${exp.location}`, margin, y);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(8, 145, 178);
    const roleText = `${exp.role}  (${exp.period})`;
    const roleWidth = doc.getTextWidth(roleText);
    doc.text(roleText, pageWidth - margin - roleWidth, y);
    y += 4.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(30, 41, 59);

    exp.achievements.forEach((ach) => {
      const achLines = doc.splitTextToSize(`• ${ach}`, contentWidth - 4);
      doc.text(achLines, margin + 2, y);
      y += achLines.length * 3.8 + 1;
    });
    y += 2;
  });

  // 5. Featured Production Projects
  checkPageBreak(50);
  y = addSectionHeader('Key Production Engineering Projects', y);

  const projectsSummary = [
    {
      title: 'Real-Time Fraud & Risk Scoring Platform with End-to-End MLOps',
      bullets: [
        'Built an end-to-end real-time fraud scoring pipeline using Feast Feature Store and XGBoost for transaction risk scoring and production-oriented inference (<12ms p99 latency).',
        'Implemented feature management, model inference, automated testing, operations monitoring, and drift monitoring (PSI/KS-test) for an MLOps workflow.',
      ],
    },
    {
      title: 'Enterprise Agentic RAG & Text-to-SQL Analytics Copilot',
      bullets: [
        'Architected a privacy-focused analytics copilot combining Ollama, schema-grounded Text-to-SQL, RAG, agent orchestration, and an embedded SQL execution engine.',
        'Implemented SQL validation and destructive DDL/DML protection with real-time KPI monitoring, alert evaluation, analytics dashboards, and CSV export.',
      ],
    },
    {
      title: 'Modern Data Lakehouse, Metrics Layer & A/B Experimentation Engine',
      bullets: [
        'Engineered a production-style Bronze, Silver, and Gold Medallion Lakehouse with structured ingestion, schema validation, deduplication, data-quality checks, and business marts.',
        'Built a reusable metrics layer and statistical A/B experimentation engine using Z-tests, Welch’s t-tests, p-values, 95% confidence intervals, and MDE.',
      ],
    },
  ];

  projectsSummary.forEach((proj) => {
    checkPageBreak(25);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(`• ${proj.title}`, margin, y);
    y += 4;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(51, 65, 85);
    proj.bullets.forEach((b) => {
      const bLines = doc.splitTextToSize(`- ${b}`, contentWidth - 4);
      doc.text(bLines, margin + 4, y);
      y += bLines.length * 3.8 + 0.8;
    });
    y += 1.5;
  });

  // 6. Certifications
  checkPageBreak(20);
  y = addSectionHeader('Certifications', y);
  CERTIFICATIONS.forEach((cert) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(15, 23, 42);
    doc.text(`• ${cert.name}`, margin + 2, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    const certSub = `— ${cert.issuer} (${cert.year})`;
    const subWidth = doc.getTextWidth(certSub);
    doc.text(certSub, margin + 2 + doc.getTextWidth(`• ${cert.name} `), y);
    y += 4.5;
  });
  y += 2;

  // 7. Education
  checkPageBreak(25);
  y = addSectionHeader('Education', y);
  EDUCATION_LIST.forEach((edu) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(`${edu.institution}`, margin, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(8, 145, 178);
    const periodWidth = doc.getTextWidth(edu.period);
    doc.text(edu.period, pageWidth - margin - periodWidth, y);
    y += 4;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(51, 65, 85);
    doc.text(`${edu.degree}  |  ${edu.location}`, margin + 2, y);
    y += 5;
  });

  // Save the PDF
  doc.save(filename);
};
