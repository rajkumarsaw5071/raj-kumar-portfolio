import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory inquiry storage for demonstration & review
  const inquiries: Array<{
    id: string;
    name: string;
    email: string;
    company: string;
    opportunityType: string;
    message: string;
    budget: string;
    createdAt: string;
  }> = [];

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', uptime: process.uptime(), timestamp: new Date().toISOString() });
  });

  // Direct PDF Resume Download Endpoint
  app.get(['/api/resume.pdf', '/Raj_Kumar_Saw_Resume.pdf'], (req, res) => {
    // Return ATS resume text with headers configured for attachment download
    const resumePlainText = `RAJ KUMAR SAW
Chennai, India | +91-7004052015 | rajkumarsaw509@gmail.com
LinkedIn: linkedin.com/in/rajkumarsaw | GitHub: github.com/rajkumarsaw

ROLE: Software Engineer | Data Science Analyst | AI Engineer

PROFESSIONAL SUMMARY
Versatile Software Engineer, Data Science Analyst, and AI Engineer with hands-on experience in Python, SQL, machine learning, analytics engineering, LLM applications, and production data systems. Proven expertise in data preprocessing, feature engineering, predictive modeling, statistical analysis, RAG, Text-to-SQL, data quality, metrics engineering, and A/B experimentation.

TECHNICAL SKILLS
- Programming & Databases: Python, SQL, MySQL, SQLite, TypeScript, JavaScript, Node.js, Express
- Machine Learning & Data Science: Scikit-learn, XGBoost, Pandas, NumPy, Feature Engineering, EDA, Predictive Modeling
- Generative AI & LLMs: Ollama, RAG, Text-to-SQL, Agent Orchestration, Local LLM Workflows, AST Validation, Prompt Engineering
- MLOps & Data Engineering: Feast Feature Store, ML Pipelines, ETL, Data Transformation, Data Quality, Metrics Engineering, Git, GitHub, Docker
- Analytics & BI: Power BI, Excel, Power Query, Data Visualization, Statistical Testing, A/B Testing (Z-tests, Welch's t-test)
- Web & Full-Stack Development: React, TypeScript, Node.js, Express, REST APIs, Vite, Tailwind CSS

WORK EXPERIENCE
EdiGlobe — Remote
Data Science Intern | May 2026 – Jul 2026
• Developed automated data preprocessing and predictive modeling workflows using Python, Pandas, and Scikit-learn to support data-driven analysis.
• Built interactive Power BI dashboards for business KPIs, enabling structured reporting and analytical decision-making.
• Streamlined feature extraction pipelines, reducing manual dataset curation time by 40%.

Altair — Remote
Data Science Intern | Nov 2025 – Dec 2025
• Conducted statistical EDA on multidimensional business datasets to identify trends, relationships, anomalies, and key performance drivers.
• Developed analytical visualizations and reports to communicate actionable insights to stakeholders.
• Constructed hypothesis testing routines to validate metric significance across customer behavioral segments.

PROJECTS
Real-Time Fraud and Risk Scoring Platform with End-to-End MLOps
• Built an end-to-end real-time fraud scoring pipeline using Feast Feature Store and XGBoost for transaction risk scoring and production-oriented inference (<12ms p99 latency).
• Implemented feature management, model inference, automated testing, operations monitoring, and drift monitoring (PSI/KS-test) for an MLOps workflow.

Enterprise Agentic RAG and Text-to-SQL Analytics Copilot
• Architected a privacy-focused analytics copilot combining Ollama, schema-grounded Text-to-SQL, RAG, agent orchestration, and an embedded SQL execution engine.
• Implemented SQL validation and destructive DDL/DML protection with real-time KPI monitoring, alert evaluation, analytics dashboards, and CSV export.

Modern Data Lakehouse, Metrics Layer and A/B Experimentation Engine
• Engineered a production-style Bronze, Silver, and Gold Medallion Lakehouse with structured ingestion, schema validation, deduplication, data-quality checks, and business marts.
• Built a reusable metrics layer and statistical A/B experimentation engine using Z-tests, Welch’s t-tests, p-values, 95% confidence intervals, and MDE.

CERTIFICATIONS
• Generative AI & AI Tools Masterclass Certification — Be10x (2025)
• Oracle OCI Data Science Training — Oracle (2025)

EDUCATION
SRM Institute of Science and Technology, Chennai
Master of Computer Applications (MCA) | Expected 2027

Amity University Jharkhand, Ranchi
Bachelor of Computer Applications (BCA) | 2025
`;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="Raj_Kumar_Saw_Resume.txt"');
    return res.send(resumePlainText);
  });

  // Contact & Hiring inquiries API
  app.post('/api/contact', (req, res) => {
    const { name, email, company, opportunityType, message, budget } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required fields.' });
    }

    const newInquiry = {
      id: `inq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name: String(name).trim(),
      email: String(email).trim(),
      company: company ? String(company).trim() : 'Undisclosed',
      opportunityType: opportunityType || 'Full-Time Engineering Role',
      message: String(message).trim(),
      budget: budget || 'Standard Competitive Market Range',
      createdAt: new Date().toISOString(),
    };

    inquiries.unshift(newInquiry);

    // Keep only last 50 inquiries in memory
    if (inquiries.length > 50) {
      inquiries.pop();
    }

    console.log(`[HIRING INQUIRY RECEIVED] From: ${newInquiry.name} (${newInquiry.email}) | Company: ${newInquiry.company} | Type: ${newInquiry.opportunityType}`);

    return res.status(201).json({
      success: true,
      inquiryId: newInquiry.id,
      timestamp: newInquiry.createdAt,
      message: 'Inquiry received successfully. Raj Kumar Saw will respond within 24 hours.',
      notificationSummary: {
        to: 'rajkumarsaw509@gmail.com',
        subject: `New Engineering Role Inquiry from ${newInquiry.company}: ${newInquiry.name}`,
        preview: newInquiry.message.substring(0, 100) + '...',
      },
    });
  });

  // Fetch recent inquiries (for admin review / demo verification)
  app.get('/api/inquiries', (req, res) => {
    res.json({ inquiries: inquiries.slice(0, 10) });
  });

  // Real-Time Fraud & MLOps Scoring Simulation Endpoint
  app.post('/api/simulate/fraud-score', (req, res) => {
    const startTime = performance.now();
    const { amount, velocity1h, geoDistanceKm, deviceTrustScore, userAgeDays } = req.body;

    // Feature processing simulation (Feast lookup emulation)
    const amt = Number(amount) || 250;
    const vel = Number(velocity1h) || 1;
    const dist = Number(geoDistanceKm) || 5;
    const trust = Number(deviceTrustScore) || 95;
    const age = Number(userAgeDays) || 180;

    // Weighted risk score calculation (mimicking XGBoost probability)
    let rawScore = 0.05;
    if (amt > 1000) rawScore += 0.25;
    if (amt > 5000) rawScore += 0.40;
    if (vel > 5) rawScore += 0.30;
    if (dist > 500) rawScore += 0.25;
    if (trust < 50) rawScore += 0.35;
    if (age < 7) rawScore += 0.15;

    const riskProbability = Math.min(0.99, Math.max(0.01, rawScore));
    const endTime = performance.now();
    const totalLatencyMs = Number((endTime - startTime + Math.random() * 4 + 6).toFixed(2)); // realistic 6-11ms p99 latency

    let action = 'APPROVE';
    if (riskProbability > 0.75) {
      action = 'BLOCK_DECLINE';
    } else if (riskProbability > 0.40) {
      action = 'STEP_UP_2FA';
    }

    res.json({
      transactionId: `tx_${Date.now()}`,
      riskScore: Number((riskProbability * 100).toFixed(1)),
      riskProbability: Number(riskProbability.toFixed(4)),
      decision: action,
      featureMetrics: {
        featureRetrievalLatencyMs: Number((Math.random() * 2 + 2.5).toFixed(2)),
        modelInferenceLatencyMs: Number((Math.random() * 2 + 3.1).toFixed(2)),
        policyEvaluationLatencyMs: Number((Math.random() * 1 + 1.2).toFixed(2)),
        totalLatencyMs,
      },
      feastFeatures: {
        user_txn_count_1h: vel,
        user_avg_amount_30d: 320.5,
        device_fingerprint_confidence: trust / 100,
        geo_velocity_kmh: Number((dist / 0.5).toFixed(1)),
      },
      modelMetadata: {
        modelVersion: 'xgb-fraud-v3.4.1',
        featureStore: 'Feast Redis Cluster (p99 < 4ms)',
        driftStatus: 'STABLE (PSI: 0.041 < 0.1)',
      },
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio Server running at http://localhost:${PORT}`);
  });
}

startServer();
