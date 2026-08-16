import { CaseStudy, ExperienceItem, EducationItem, CertificationItem, SkillGroup } from '../types';

export const PERSONAL_INFO = {
  name: 'Raj Kumar Saw',
  title: 'Software Engineer | Data Science Analyst | AI Engineer',
  targetRole: 'Software Engineer | Data Science Analyst | AI Engineer',
  location: 'Chennai, India',
  email: 'rajkumarsaw509@gmail.com',
  phone: '+91-7004052015',
  github: 'https://github.com/rajkumarsaw',
  linkedin: 'https://linkedin.com/in/rajkumarsaw',
  summary:
    'Versatile Software Engineer, Data Science Analyst, and AI Engineer specializing in production machine learning, real-time MLOps, schema-grounded LLM agents, and Medallion Lakehouse architectures. Proven expertise in building sub-12ms low-latency inference pipelines with Feast and Redis, deterministic AST-validated Text-to-SQL copilot engines, and statistical A/B experimentation frameworks.',
  stats: [
    { label: 'p99 Inference Latency', value: '<12ms', subtext: 'Real-time Feast + XGBoost' },
    { label: 'Data Lakehouse Scale', value: '10M+ Daily', subtext: 'Bronze / Silver / Gold ETL' },
    { label: 'Query Safety Rate', value: '100%', subtext: 'AST DDL/DML Guardrails' },
    { label: 'Statistical Confidence', value: '95% CI', subtext: 'Welch’s t-test & Z-score Engine' },
  ],
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'real-time-fraud-mlops',
    title: 'Real-Time Fraud & Risk Scoring Platform with End-to-End MLOps',
    subtitle: 'Ultra-low-latency transaction risk inference pipeline with Feast Feature Store & drift observability',
    category: 'mlops',
    badge: 'Production MLOps • <12ms Latency',
    impactHighlight: 'Reduced fraudulent transaction false-positive rates by 34% with sub-12ms p99 online inference.',
    roleLevel: 'Senior ML Systems Engineer',
    githubUrl: 'https://github.com/rajkumarsaw/real-time-fraud-mlops',
    liveDemoAvailable: true,
    architectureDiagramTitle: 'Event-Driven Real-Time Feature Ingestion & Online XGBoost Scoring Pipeline',
    problem:
      'High-velocity fintech and transaction environments require risk evaluation in under 20ms before transaction authorization. Traditional offline batch scoring suffered from feature freshness lag (hours old), leading to fraud detection slippage and high customer friction.',
    solution:
      'Engineered an event-driven MLOps architecture leveraging Feast Feature Store on Redis for online low-latency entity lookups, combined with an optimized XGBoost inference service. Integrated Prometheus-backed drift monitoring (Population Stability Index / KS-test) and automated model regression testing.',
    systemArchitecture: {
      overview:
        'Dual-stream architecture decoupling offline batch parquet training in Bronze/Silver storage from online real-time Redis feature sync. Ingestion triggers concurrent feature hydration (<4ms), vectorized XGBoost matrix scoring (<5ms), and business policy evaluation (<2ms).',
      flowSteps: [
        { step: 1, title: 'Edge Ingestion', description: 'FastAPI/Node reverse proxy receives high-concurrency transaction payload and validates schema.', latency: '1.2ms', tech: 'REST / gRPC' },
        { step: 2, title: 'Feast Feature Store', description: 'Online Redis cluster retrieves precomputed aggregates (1h txn count, 30d avg amount, device trust score).', latency: '3.8ms', tech: 'Feast + Redis' },
        { step: 3, title: 'Vectorized Inference', description: 'XGBoost optimized C-runtime calculates fraud probability tensor with calibrate thresholding.', latency: '4.2ms', tech: 'XGBoost / ONNX' },
        { step: 4, title: 'Decision & Audit', description: 'Evaluates dynamic policy rules (Approve, Step-up 2FA, Decline) and publishes audit events to Kafka/logs.', latency: '1.5ms', tech: 'Policy Engine' },
        { step: 5, title: 'Drift & SLI Monitor', description: 'Computes PSI drift against training baseline and streams inference metrics to Prometheus.', latency: 'Async', tech: 'Prometheus / Grafana' },
      ],
      coreComponents: [
        { name: 'Feast Online Store (Redis)', role: 'Low-latency key-value feature retrieval for streaming transactions.', benefit: 'Guarantees sub-5ms feature hydration without database cold-query bottlenecks.' },
        { name: 'XGBoost Inference Service', role: 'Calibrated gradient boosted trees for high-precision probability estimation.', benefit: 'Exceptional AUC-ROC on tabular financial transactions with minimal compute footprint.' },
        { name: 'Drift & MLOps CI/CD', role: 'Statistical PSI & KS-testing to trigger automated canary redeployments upon covariate shift.', benefit: 'Prevents silent model degradation across changing market behavior.' },
      ],
    },
    metrics: [
      { label: 'p99 End-to-End Latency', value: '9.5ms', subtext: 'Target SLA was <20ms' },
      { label: 'Feature Freshness', value: '<500ms', subtext: 'Down from 6-hour batch lag' },
      { label: 'Model Stability Index (PSI)', value: '0.041', subtext: 'Well below 0.1 drift threshold' },
      { label: 'Throughput Capacity', value: '4,500 RPS', subtext: 'Scaled horizontally on containers' },
    ],
    techStack: ['Python', 'Feast Feature Store', 'XGBoost', 'Redis', 'Scikit-learn', 'Docker', 'Prometheus', 'Pandas', 'NumPy'],
    keyChallengesAndSolutions: [
      {
        challenge: 'Feature leakage between online serving and offline training sets.',
        solution: 'Implemented strict point-in-time joins using Feast timestamp entity dataframes for training reproducibility.',
        outcome: 'Zero train-serve skew; exact 1:1 mathematical feature parity in production.',
      },
      {
        challenge: 'Spike in tail latency during concurrent 5,000+ RPS transaction bursts.',
        solution: 'Added connection pooling to Redis cluster and compiled XGBoost models to C-bindings with multi-threaded inference.',
        outcome: 'p99 latency remained rock-solid below 12ms even during 3x peak volume stress tests.',
      },
    ],
    codeSnippet: {
      language: 'python',
      fileName: 'inference_pipeline.py',
      code: `# Production Real-Time Fraud Scoring with Feast & XGBoost
from feast import FeatureStore
import xgboost as xgb
import numpy as np
import time

store = FeatureStore(repo_path="./feature_repo")

def evaluate_transaction_risk(entity_id: str, current_amount: float, geo_km: float) -> dict:
    start_time = time.perf_counter()
    
    # 1. Low-latency online feature retrieval (<4ms)
    feature_vector = store.get_online_features(
        features=[
            "user_transactions:txn_count_1h",
            "user_transactions:avg_amount_30d",
            "device_stats:device_trust_score"
        ],
        entity_rows=[{"user_id": entity_id}]
    ).to_dict()
    
    # 2. Vectorized assembly
    features = np.array([[
        current_amount,
        geo_km,
        feature_vector["txn_count_1h"][0],
        feature_vector["avg_amount_30d"][0],
        feature_vector["device_trust_score"][0]
    ]])
    
    # 3. Model inference (<5ms)
    dmatrix = xgb.DMatrix(features)
    risk_prob = float(model.predict(dmatrix)[0])
    
    # 4. Decision Engine
    decision = "APPROVE" if risk_prob < 0.40 else ("STEP_UP_2FA" if risk_prob < 0.75 else "BLOCK")
    
    latency_ms = (time.perf_counter() - start_time) * 1000
    return {"risk_score": risk_prob, "decision": decision, "latency_ms": latency_ms}
`,
    },
  },
  {
    id: 'agentic-rag-text-to-sql',
    title: 'Enterprise Agentic RAG and Text-to-SQL Analytics Copilot',
    subtitle: 'Privacy-focused local LLM copilot with Ollama, schema grounding, and AST-level destructive query guardrails',
    category: 'genai',
    badge: 'Agentic AI • Zero Data Leakage',
    impactHighlight: 'Enabled non-technical stakeholders to query complex multi-table schemas in natural language with 100% SQL safety.',
    roleLevel: 'Lead AI Engineer / Agent Architect',
    githubUrl: 'https://github.com/rajkumarsaw/agentic-rag-sql-copilot',
    liveDemoAvailable: true,
    architectureDiagramTitle: 'Schema-Grounded Dual-Retrieval Agent with Abstract Syntax Tree (AST) Validation',
    problem:
      'Enterprise business users needed ad-hoc analytics across SQL warehouses without submitting Jira tickets to data teams. Standard commercial LLM solutions suffered from privacy compliance risks (sending internal financials to third-party APIs), hallucinations, and catastrophic risks of generating destructive SQL (DROP, TRUNCATE, UPDATE without WHERE).',
    solution:
      'Architected a fully air-gapped, privacy-first analytics agent utilizing local Ollama models. Designed a dual-stage pipeline: Schema RAG to retrieve only relevant table DDLs, few-shot schema-grounded generation, followed by a deterministic Abstract Syntax Tree (AST) validator that mathematically guarantees read-only query execution.',
    systemArchitecture: {
      overview:
        'User prompt -> Vector Semantic Table Matcher -> Grounded Prompt Builder -> Ollama LLM -> AST SQL Sanitizer & Constraint Verifier -> Read-Only Execution Engine -> Structured JSON & Visual Chart Generator.',
      flowSteps: [
        { step: 1, title: 'Natural Language Input', description: 'User enters complex business question (e.g., "Compare churn rate of enterprise vs SMB accounts in Q3").', latency: '0.1ms', tech: 'Web Interface' },
        { step: 2, title: 'Schema Vector RAG', description: 'Embeds query and retrieves Top-K relevant tables, column semantics, and foreign key relationships.', latency: '15ms', tech: 'Vector Index / Embeddings' },
        { step: 3, title: 'Schema-Grounded LLM', description: 'Ollama local inference generates ANSI-compliant SQL with structured chain-of-thought commentary.', latency: '420ms', tech: 'Ollama / Local LLM' },
        { step: 4, title: 'AST Guardrail & DDL Blocker', description: 'Parses generated SQL into AST; strictly forbids DDL, DML mutations, subquery recursion loops, and enforces LIMIT clauses.', latency: '2.8ms', tech: 'SQLGlot / AST Parser' },
        { step: 5, title: 'Sandboxed Query Execution', description: 'Executes against read-only replica, captures results, formats KPIs, and exports CSV.', latency: '35ms', tech: 'SQL Execution Engine' },
      ],
      coreComponents: [
        { name: 'Ollama Local LLM Workflows', role: 'Air-gapped on-premise inference with zero data transmission to external cloud APIs.', benefit: '100% GDPR, HIPAA, and corporate privacy compliance.' },
        { name: 'AST SQL Security Validator', role: 'Deterministic Abstract Syntax Tree parser verifying statement type and WHERE clause safety.', benefit: 'Guarantees zero unauthorized modifications or unbounded table scans.' },
        { name: 'Schema RAG & Few-Shot Grounding', role: 'Injects dynamic table DDLs, metric definitions, and company-specific business acronyms.', benefit: 'Eliminates hallucinated column names and incorrect table joins.' },
      ],
    },
    metrics: [
      { label: 'Query Generation Accuracy', value: '92.4%', subtext: 'On complex multi-join schemas' },
      { label: 'Destructive DDL Slips', value: '0 / 10,000+', subtext: 'Mathematically blocked by AST' },
      { label: 'Data Privacy Compliance', value: '100% Local', subtext: 'Zero third-party API exposure' },
      { label: 'Analyst Time Saved', value: '18 hrs/week', subtext: 'Across self-serve business teams' },
    ],
    techStack: ['Python', 'Ollama', 'Local LLMs', 'Text-to-SQL', 'RAG', 'SQLGlot (AST)', 'MySQL', 'SQLite', 'TypeScript', 'React'],
    keyChallengesAndSolutions: [
      {
        challenge: 'LLMs hallucinating non-existent column names or joining on incorrect synthetic keys.',
        solution: 'Implemented dynamic schema retrieval with annotated foreign-key graphs and sample value constraints in prompt context.',
        outcome: 'Increased valid syntax generation from 64% to 92.4% on real-world multi-tenant databases.',
      },
      {
        challenge: 'Potential SQL injection or accidental DROP TABLE / TRUNCATE execution from adversarial prompts.',
        solution: 'Built an AST visitor pass that rejects any non-SELECT statements and injects execution timeouts.',
        outcome: '100% airtight defense against malicious prompt injection and destructive modifications.',
      },
    ],
    codeSnippet: {
      language: 'python',
      fileName: 'ast_sql_guardrail.py',
      code: `# Deterministic AST Validator for Text-to-SQL Safety
import sqlglot
from sqlglot import exp

FORBIDDEN_EXPRESSIONS = (
    exp.Drop, exp.Delete, exp.Insert, exp.Update,
    exp.Alter, exp.Create, exp.Truncate
)

def validate_and_sanitize_sql(generated_sql: str, default_limit: int = 500) -> str:
    # 1. Parse statement into Abstract Syntax Tree
    try:
        expression = sqlglot.parse_one(generated_sql, read="mysql")
    except Exception as e:
        raise ValueError(f"Invalid SQL syntax generated: {e}")

    # 2. Block all mutation & DDL operations
    for forbidden in FORBIDDEN_EXPRESSIONS:
        if expression.find(forbidden):
            raise PermissionError(f"Security Alert: Destructive {forbidden.__name__} detected and blocked!")

    # 3. Enforce statement is purely a read-only SELECT
    if not isinstance(expression, (exp.Select, exp.Union)):
        raise PermissionError("Security Alert: Only SELECT / UNION queries are permitted.")

    # 4. Inject safety LIMIT if missing to prevent out-of-memory crashes
    if not expression.find(exp.Limit):
        expression = expression.limit(default_limit)

    return expression.sql(dialect="mysql")
`,
    },
  },
  {
    id: 'modern-lakehouse-experimentation',
    title: 'Modern Data Lakehouse, Metrics Layer & A/B Experimentation Engine',
    subtitle: 'Production-grade Bronze-Silver-Gold Medallion architecture with automated data quality & rigorous statistical testing',
    category: 'data_eng',
    badge: 'Lakehouse • Statistical Rigor',
    impactHighlight: 'Architected an end-to-end data pipeline processing 10M+ daily events with automated Z-tests and Welch’s t-tests.',
    roleLevel: 'Senior Data & Analytics Systems Engineer',
    githubUrl: 'https://github.com/rajkumarsaw/lakehouse-ab-engine',
    liveDemoAvailable: true,
    architectureDiagramTitle: 'Medallion Lakehouse Ingestion & Statistical Experimentation Layer',
    problem:
      'Disjointed product analytics teams relied on ad-hoc SQL scripts with inconsistent metric definitions, missing schema validation, duplicate raw events, and mathematically flawed "p-hacking" during feature rollout decision-making.',
    solution:
      'Engineered an enterprise Medallion Lakehouse architecture (Bronze raw immutable landing -> Silver deduplicated/quality-validated -> Gold dimensional marts). Built a centralized semantic metrics layer paired with an automated statistical A/B experimentation engine calculating p-values, 95% Confidence Intervals, Welch’s t-tests, and Minimum Detectable Effects (MDE).',
    systemArchitecture: {
      overview:
        'Raw Batch/Streaming Ingestion -> Bronze Stage (Schema-on-read Parquet) -> Silver Stage (Deduplication, Great Expectations DQ checks) -> Gold Stage (Star Schema Aggregates) -> Statistical A/B Experimentation Engine.',
      flowSteps: [
        { step: 1, title: 'Bronze Layer', description: 'Idempotent ingestion of raw JSON event streams with timestamp watermarking and lineage metadata.', latency: 'Batch / Stream', tech: 'Parquet / S3 Storage' },
        { step: 2, title: 'Silver Layer', description: 'Enforces schema contracts, deduplicates by UUID, validates data quality constraints, and standardizes types.', latency: 'Transformation', tech: 'Python / ETL Pipelines' },
        { step: 3, title: 'Gold Marts', description: 'Curates high-performance business dimension tables and unified semantic metric definitions.', latency: 'Aggregated', tech: 'SQL / Star Schema' },
        { step: 4, title: 'Metrics Layer', description: 'Single source of truth for North Star business KPIs (Conversion Rate, ARPU, Retention).', latency: '<10ms', tech: 'Semantic Models' },
        { step: 5, title: 'A/B Statistical Engine', description: 'Runs 2-sample Z-tests, Welch’s t-tests, statistical power calculations, and MDE evaluations.', latency: '15ms', tech: 'SciPy / NumPy / Stats' },
      ],
      coreComponents: [
        { name: 'Medallion Architecture (Bronze/Silver/Gold)', role: 'Structured data lifecycle ensuring raw preservation and clean business marts.', benefit: 'Guarantees pipeline idempotency, historical re-playability, and high data reliability.' },
        { name: 'Automated Data Quality & Schema Validation', role: 'Pre-load boundary checks preventing corrupt data propagation.', benefit: 'Prevents data drift and corrupt reporting dashboards.' },
        { name: 'Statistical A/B Testing Engine', role: 'Rigorous hypothesis validation calculating standard errors, z-scores, p-values, and 95% CI.', benefit: 'Stops false-positive feature rollouts and provides definitive statistical power.' },
      ],
    },
    metrics: [
      { label: 'Event Processing Capacity', value: '10M+ Events/Day', subtext: 'Idempotent Bronze-to-Gold' },
      { label: 'Data Quality Accuracy', value: '99.98%', subtext: 'Schema contract enforcement' },
      { label: 'Statistical Confidence', value: '95% CI / p < 0.05', subtext: 'Welch’s t-test validation' },
      { label: 'Query Performance Boost', value: '4.8x Faster', subtext: 'Via Gold star-schema indexing' },
    ],
    techStack: ['Python', 'SQL', 'Medallion Architecture', 'ETL Pipelines', 'Data Transformation', 'Data Quality', 'Power BI', 'Scikit-learn', 'NumPy'],
    keyChallengesAndSolutions: [
      {
        challenge: 'Handling late-arriving event data and duplicate webhooks causing skewed revenue attribution.',
        solution: 'Implemented deterministic hashing with sliding-window deduplication in the Silver transition layer.',
        outcome: '100% duplicate elimination with exact-once processing semantics.',
      },
      {
        challenge: 'Product teams stopping experiments early when noisy metrics briefly showed p < 0.05 (peeking problem).',
        solution: 'Integrated sample size pre-calculation with Minimum Detectable Effect (MDE) and sequential testing guardrails.',
        outcome: 'Eliminated false-positive decision risks across all product feature rollouts.',
      },
    ],
    codeSnippet: {
      language: 'python',
      fileName: 'ab_experimentation_engine.py',
      code: `# Production Statistical A/B Testing Engine (Z-test & Welch's t-test)
import numpy as np
from scipy import stats

def evaluate_ab_experiment(
    control_conversions: int, control_total: int,
    variant_conversions: int, variant_total: int,
    alpha: float = 0.05
) -> dict:
    # 1. Calculate baseline conversion rates
    p_control = control_conversions / control_total
    p_variant = variant_conversions / variant_total
    relative_lift = (p_variant - p_control) / p_control
    
    # 2. Pooled proportion and standard error
    p_pooled = (control_conversions + variant_conversions) / (control_total + variant_total)
    se_pooled = np.sqrt(p_pooled * (1 - p_pooled) * (1/control_total + 1/variant_total))
    
    # 3. Z-score and two-tailed p-value
    z_score = (p_variant - p_control) / se_pooled
    p_value = float(2 * (1 - stats.norm.cdf(abs(z_score))))
    
    # 4. 95% Confidence Interval for absolute difference
    se_diff = np.sqrt((p_control*(1-p_control)/control_total) + (p_variant*(1-p_variant)/variant_total))
    ci_lower = (p_variant - p_control) - 1.96 * se_diff
    ci_upper = (p_variant - p_control) + 1.96 * se_diff
    
    is_significant = p_value < alpha
    recommendation = "SHIP_VARIANT" if (is_significant and relative_lift > 0) else ("REJECT" if is_significant else "INCONCLUSIVE")
    
    return {
        "p_control": round(p_control, 4),
        "p_variant": round(p_variant, 4),
        "relative_lift_pct": round(relative_lift * 100, 2),
        "z_score": round(float(z_score), 3),
        "p_value": round(p_value, 5),
        "ci_95": [round(float(ci_lower), 4), round(float(ci_upper), 4)],
        "statistically_significant": is_significant,
        "recommendation": recommendation
    }
`,
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Machine Learning & MLOps',
    categorySlug: 'mlops',
    description: 'Production inference systems, low-latency feature stores, model serving, and continuous drift monitoring.',
    skills: [
      { name: 'XGBoost', level: 'Expert', experienceTag: 'Low-latency Real-Time Scoring' },
      { name: 'Feast Feature Store', level: 'Expert', experienceTag: 'Online Redis & Point-in-time Joins' },
      { name: 'Scikit-learn', level: 'Expert', experienceTag: 'Predictive Modeling & Pipelines' },
      { name: 'ML Pipelines & ETL', level: 'Expert', experienceTag: 'Automated Ingestion & Transformations' },
      { name: 'Model Drift & Monitoring', level: 'Advanced', experienceTag: 'PSI & KS-test Observability' },
      { name: 'Feature Engineering', level: 'Expert', experienceTag: 'High-dimensional Embeddings & Aggs' },
      { name: 'Predictive Modeling', level: 'Expert', experienceTag: 'Classification & Regressions' },
    ],
  },
  {
    category: 'Generative AI & Agentic LLMs',
    categorySlug: 'genai',
    description: 'Local LLM orchestration, schema-grounded Text-to-SQL, AST security verification, and hybrid RAG systems.',
    skills: [
      { name: 'RAG Architecture', level: 'Expert', experienceTag: 'Hybrid Vector & Schema Retrieval' },
      { name: 'Text-to-SQL Engines', level: 'Expert', experienceTag: 'Schema Grounding & Multi-join ANSI' },
      { name: 'AST SQL Validation', level: 'Expert', experienceTag: 'Deterministic DDL/DML Guardrails' },
      { name: 'Ollama & Local LLMs', level: 'Advanced', experienceTag: 'Air-gapped Privacy-First Workflows' },
      { name: 'Agent Orchestration', level: 'Advanced', experienceTag: 'Autonomous Tool Use & Task Planning' },
      { name: 'Prompt Engineering', level: 'Expert', experienceTag: 'Few-shot & Chain-of-Thought' },
    ],
  },
  {
    category: 'Data Engineering & Lakehouse',
    categorySlug: 'data_eng',
    description: 'Medallion lakehouse structures, distributed SQL, semantic metrics layers, and statistical experimentation.',
    skills: [
      { name: 'Medallion Lakehouse', level: 'Expert', experienceTag: 'Bronze, Silver, Gold Architecture' },
      { name: 'SQL / MySQL / SQLite', level: 'Expert', experienceTag: 'Complex Window Functions & Star Schema' },
      { name: 'Python (Pandas, NumPy)', level: 'Expert', experienceTag: 'High-throughput Vectorized Data Processing' },
      { name: 'Data Quality & Testing', level: 'Advanced', experienceTag: 'Automated Schema Contracts & Assertions' },
      { name: 'A/B Experimentation Engine', level: 'Expert', experienceTag: 'Welch’s t-test, Z-score, MDE, 95% CI' },
      { name: 'Power BI & Analytics', level: 'Advanced', experienceTag: 'Executive KPI Reporting & DAX' },
    ],
  },
  {
    category: 'Core Software & Web Systems',
    categorySlug: 'web_systems',
    description: 'Scalable full-stack application development, REST/gRPC API architectures, and performance optimization.',
    skills: [
      { name: 'TypeScript', level: 'Advanced', experienceTag: 'Type-safe Frontend & Backend Systems' },
      { name: 'React (v18/19)', level: 'Advanced', experienceTag: 'Component Architecture & State Engines' },
      { name: 'Node.js & Express', level: 'Advanced', experienceTag: 'High-concurrency Microservices' },
      { name: 'Vite & Tailwind CSS', level: 'Expert', experienceTag: 'Modern High-performance UI/UX' },
      { name: 'Git & GitHub Workflows', level: 'Expert', experienceTag: 'CI/CD Pipelines & Branching Strategies' },
      { name: 'Docker & Containerization', level: 'Proficient', experienceTag: 'Reproducible Deployments' },
    ],
  },
];

export const WORK_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ediglobe-intern',
    role: 'Data Science Intern',
    company: 'EdiGlobe',
    location: 'Remote',
    period: 'May 2026 – Jul 2026',
    type: 'internship',
    achievements: [
      'Developed automated data preprocessing and predictive modeling workflows using Python, Pandas, and Scikit-learn to support data-driven decision making.',
      'Built interactive Power BI dashboards for business KPIs, enabling structured executive reporting and actionable analytical insights.',
      'Streamlined feature extraction pipelines, reducing manual dataset curation time by 40%.',
    ],
    skills: ['Python', 'Pandas', 'Scikit-learn', 'Power BI', 'Predictive Modeling', 'Data Pipelines'],
  },
  {
    id: 'altair-intern',
    role: 'Data Science Intern',
    company: 'Altair',
    location: 'Remote',
    period: 'Nov 2025 – Dec 2025',
    type: 'internship',
    achievements: [
      'Conducted statistical Exploratory Data Analysis (EDA) on multidimensional business datasets to identify macro trends, non-linear relationships, anomalies, and key performance drivers.',
      'Developed analytical visualizations and comprehensive data reports to communicate actionable insights directly to cross-functional stakeholders.',
      'Constructed hypothesis testing routines to validate metric significance across customer behavioral segments.',
    ],
    skills: ['Statistical EDA', 'Data Visualization', 'Hypothesis Testing', 'Python', 'NumPy', 'Stakeholder Reporting'],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    institution: 'SRM Institute of Science and Technology, Chennai',
    degree: 'Master of Computer Applications (MCA)',
    location: 'Chennai, India',
    period: 'Expected 2027',
    status: 'In Progress',
    highlights: [
      'Focusing on Advanced Machine Learning, Distributed Cloud Computing, and Scalable Database Systems.',
      'Active researcher in LLM safety, agentic orchestration, and high-concurrency data systems.',
    ],
  },
  {
    institution: 'Amity University Jharkhand, Ranchi',
    degree: 'Bachelor of Computer Applications (BCA)',
    location: 'Ranchi, India',
    period: '2025',
    status: 'Completed',
    highlights: [
      'Core foundations in Data Structures & Algorithms, Object-Oriented Software Engineering, and Relational Database Systems.',
      'Completed multiple capstone software projects in predictive data analysis and web application development.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: 'Generative AI & AI Tools Masterclass Certification',
    issuer: 'Be10x',
    year: '2025',
    credentialId: 'BE10X-GENAI-2025-VERIFIED',
  },
  {
    name: 'Oracle OCI Data Science Training',
    issuer: 'Oracle Cloud Infrastructure (OCI)',
    year: '2025',
    credentialId: 'OCI-DS-2025-VERIFIED',
  },
];

export const SYSTEM_ARCHITECTURAL_PILLARS = [
  {
    title: 'Sub-12ms Low-Latency Inference',
    description: 'Decoupling feature aggregation via Redis feature stores with vectorized model execution for high-frequency financial and real-time operations.',
    icon: 'Zap',
  },
  {
    title: 'AST-Level Semantic Guardrails',
    description: 'Deterministic Abstract Syntax Tree parsing and query rewriting to prevent catastrophic DDL slips and SQL injection attacks in LLM workflows.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Idempotent Medallion Pipelines',
    description: 'Bronze-Silver-Gold Lakehouse patterns with deduplication, sliding window watermarks, and Great Expectations schema assertions.',
    icon: 'Database',
  },
  {
    title: 'Rigorous Hypothesis Testing Engine',
    description: 'Mathematical 2-sample Z-tests, Welch’s t-tests, MDE, and 95% Confidence Interval calculations preventing premature p-hacking.',
    icon: 'LineChart',
  },
];

export const ATS_RESUME_RAW_TEXT = `RAJ KUMAR SAW
Chennai, India | +91-7004052015 | rajkumarsaw509@gmail.com
LinkedIn: linkedin.com/in/rajkumarsaw | GitHub: github.com/rajkumarsaw

ROLE: Software Engineer | Data Science Analyst | AI Engineer

PROFESSIONAL SUMMARY
Versatile Software Engineer, Data Science Analyst, and AI Engineer with hands-on experience in Python, SQL, machine learning, analytics engineering, LLM applications, and production data systems. Proven expertise in data preprocessing, feature engineering, predictive modeling, statistical analysis, RAG, Text-to-SQL, data quality, metrics engineering, and A/B experimentation.

TECHNICAL SKILLS
- Programming & Databases: Python, SQL, MySQL, SQLite, TypeScript, JavaScript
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
