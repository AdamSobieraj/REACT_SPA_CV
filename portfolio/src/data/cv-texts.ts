// ============================================================
// TEKSTY CV — wszystkie teksty PL/EN w jednym miejscu
// Tekst o dwóch wersjach to słownik: { pl: '…', en: '…' }
// Typy i resolver: src/data/cv.ts
// ============================================================

import type { LocalCvContent } from './cv';

export const cvData: LocalCvContent = {
  profile: {
    name: 'Adam Sobieraj',
    roles: ['AI Engineer', 'LLM / RAG / Agents (MCP)', 'Senior Java Developer', 'Python • Spring Boot'],
    // ← WYMIENIJ: wrzuć swoje zdjęcie do folderu public/ (np. public/photo.jpg)
    //   i zmień poniższą ścieżkę.
    photo: import.meta.env.BASE_URL + 'photo.jpg',
    tagline: {
      pl: 'Projektuję i wdrażam produkcyjne systemy AI — RAG pipeline’y, inteligentne agenty i semantyczne wyszukiwanie — które mierzalnie skracają czas obsługi i obniżają koszty. Oparte na 9+ latach enterprise developmentu w Javie i 3+ latach w Pythonie.',
      en: 'I design and deploy production-grade AI systems — RAG pipelines, intelligent agents, and semantic search — that measurably reduce handling time and cut costs. I build on 9+ years of enterprise development in Java and 3+ years in Python.',
    },
    location: 'Wrocław, Poland',
    email: 'adam.sobieraj@op.pl',
    phone: '+48 690 238 789',
    availability: {
      pl: 'Dostępny od zaraz / 4 tyg. okresu wypowiedzenia • Remote / relocation w EU',
      en: 'Available immediately / 4-week notice • Remote / relocation within the EU',
    },
    summary: [
      {
        pl: 'AI Engineer i Senior Java Developer z ponad 9-letnim doświadczeniem w dużych projektach enterprise (bankowość, farmacja, automatyka przemysłowa) i 2+ lat praktycznej pracy z modelami LLM w produkcji.',
        en: 'AI Engineer and Senior Java Developer with 9+ years of experience in large-scale enterprise projects (banking, pharma, industrial automation) and a 2+ years of hands-on work with LLMs in production.',
      },
      {
        pl: 'Specjalizuję się w projektowaniu RAG pipeline’ów, agentach AI opartych na MCP oraz systemach semantycznego wyszukiwania (Qdrant, embeddings) — z integracjami OpenAI GPT-4/o1 i Anthropic Claude.',
        en: 'Specialized in designing RAG pipelines, MCP-based AI agents and semantic search systems (Qdrant, embeddings) — with OpenAI GPT-4/o1 and Anthropic Claude integrations.',
      },
      {
        pl: 'Łączę to z silnym backendem: Java 8/11/17/21, Spring Boot 3.x, Python, mikroserwisy, Kafka, AWS/Azure. Realne efekty: -40% długu technicznego, 50+ krytycznych bugów zamkniętych, -30% czasu deploymentu.',
        en: 'Combined with a strong backend: Java 8/11/17/21, Spring Boot 3.x, Python, microservices, Kafka, AWS/Azure. Real impact: -40% technical debt, 50+ critical bugs closed, -30% deployment time.',
      },
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/AdamSobieraj', kind: 'github' },
      { label: 'LinkedIn', url: 'https://linkedin.com/in/adam-sobieraj', kind: 'linkedin' },
      { label: 'E-mail', url: 'mailto:adam.sobieraj@op.pl', kind: 'mail' },
      { label: '+48 690 238 789', url: 'tel:+48690238789', kind: 'phone' },
    ],
  },

  experience: [
    {
      company: { pl: 'ŻABKA POLSKA (via ASTEK)', en: 'ŻABKA POLSKA (VIA ASTEK)' },
      role: 'AI Engineer / Python Developer',
      period: { pl: '10.2026 — obecnie', en: '10.2026 — Present' },
      location: { pl: 'Wrocław', en: 'Wrocław' },
      description: {
        pl: 'Contract scanning & field-extraction POC na Azure (PoC / R&D, Agile / Scrum): skanowane umowy PDF zamieniane przez Azure Document Intelligence na Markdown, zapisywane w Cosmos DB, a workery Celery wyciągają pola kontraktu zgodnie ze specyfikacją pól w Excelu. Dostarczone z użyciem agentów AI do kodowania (GitHub Copilot, Claude Code), z pipeline’m wdrożeniowym Azure, stosem docker-compose i Infrastructure-as-Code.',
        en: 'Contract scanning & field-extraction POC on Azure (PoC / R&D, Agile / Scrum): scanned contract PDFs converted to Markdown by Azure Document Intelligence, stored in Cosmos DB, with Celery workers extracting contract fields per an Excel field specification. Delivered with AI coding agents (GitHub Copilot, Claude Code), including the Azure deployment pipeline, docker-compose stack and Infrastructure-as-Code.',
      },
      highlights: [
        {
          pl: 'Zaprojektowany i zbudowany pipeline POC: skanowane umowy PDF → Azure Document Intelligence → Markdown → Cosmos DB',
          en: 'Designed and built the POC pipeline: scanned contract PDFs → Azure Document Intelligence → Markdown → Cosmos DB',
        },
        {
          pl: 'Workery Celery z multithreadingiem Pythona, ekstrahujące pola kontraktu wg specyfikacji pól w Excelu',
          en: 'Celery workers with Python multithreading extracting contract fields per an Excel field specification',
        },
        {
          pl: 'Pipeline wdrożeniowy Azure, stos docker-compose i Infrastructure-as-Code dla środowiska Azure',
          en: 'Azure deployment pipeline, docker-compose stack and Infrastructure-as-Code for the Azure environment',
        },
        {
          pl: 'Narzędzie benchmarkujące porównujące strategie chunkingu i konwertery PDF-to-Markdown (leaderboard metod)',
          en: 'Benchmarking tool comparing chunking strategies and PDF-to-Markdown converters (leaderboard of methods)',
        },
        {
          pl: 'Testy end-to-end na maszynie Linux przez SSH; monitoring zachowania aplikacji i zasobów VM (CPU/pamięć)',
          en: 'End-to-end testing on a Linux VM over SSH; monitored application behaviour and VM resource usage (CPU/memory)',
        },
        {
          pl: 'Rozwój z agentami AI do kodowania (GitHub Copilot, Claude Code): własne agenci, skills i instruction-driven workflows',
          en: 'Development with AI coding agents (GitHub Copilot, Claude Code): custom agents, skills and instruction-driven workflows',
        },
      ],
      tech: ['Python', 'Celery', 'FastAPI', 'Pydantic', 'Azure Document Intelligence', 'Cosmos DB', 'Azure (pipelines, IaC)', 'Docker / docker-compose', 'Linux', 'SSH', 'GitHub Copilot', 'Claude Code', 'Excel field mapping', 'PDF / Markdown', 'Testcontainers'],
    },
    {
      company: { pl: 'BNP Paribas', en: 'BNP Paribas' },
      role: 'AI Engineer / Java Developer',
      period: { pl: '06.2025 — 10.2026', en: '06.2025 — 10.2026' },
      location: { pl: 'Wrocław', en: 'Wrocław' },
      description: {
        pl: 'AI-powered banking automation & agentic workflows — produkcyjne systemy AI dla bankowości, od POC do produkcji. Jednostowy właściciel komponentu RAG asystenta dla analityków systemów biznesowych: czat sięgający po kontekst z Jiry, Confluence, notatek i tooli MCP, agregujący informacje między źródłami w standardzie ISO 20022. Infrastruktura wewnętrzna przez interfejsy kompatybilne z AWS; Dell PowerScale przez SDK. Metodyka: Agile / Scrum.',
        en: 'AI-powered banking automation & agentic workflows — production-grade AI systems for banking, from POC to production. Sole owner of the RAG component behind the assistant for business-systems analysts: a chat pulling context from Jira, Confluence, a note-taking application and MCP tools, aggregating information across sources under the ISO 20022 standard. Internal infrastructure via AWS-compatible interfaces; Dell PowerScale via SDK. Methodology: Agile / Scrum.',
      },
      highlights: [
        {
          pl: 'Jednostowy właściciel pełnego komponentu RAG: embeddings, wektoryzacja i semantic search po Jirze, Confluence, notatkach i dokumentach; integracje MCP, Jira, Confluence',
          en: 'Sole owner of the full RAG component: embeddings, vectorization and semantic search over Jira, Confluence, notes and documents; MCP, Jira and Confluence communication',
        },
        {
          pl: 'Agenticzny asystent czatowy dla analityków systemów biznesowych: tooli MCP i wiele źródeł wiedzy',
          en: 'Agentic chat assistant for business-systems analysts: MCP tools and multiple knowledge sources',
        },
        {
          pl: 'Przetwarzanie całych dokumentów razem z promptami i monitorowanie aktywności end-userów; standard ISO 20022',
          en: 'Processed entire documents together with prompts and monitored end-user activity; ISO 20022 standard',
        },
        {
          pl: 'Integracje Dell PowerScale przez SDK na wewnętrznej, kompatybilnej z AWS infrastrukturze',
          en: 'Dell PowerScale integrations via SDK on internal, AWS-compatible infrastructure',
        },
        {
          pl: 'OpenAI GPT-4/o1 i Anthropic Claude w produkcji; AI REST API (Spring Boot 3.x/4.x, Java 21, FastAPI)',
          en: 'OpenAI GPT-4/o1 and Anthropic Claude integrated into production; AI REST APIs (Spring Boot 3.x/4.x, Java 21, FastAPI)',
        },
        {
          pl: 'LLM guardrails dla wywołań agentów: limity, rate limity i restrykcje użycia przez wewnętrzny LLM gateway',
          en: 'LLM guardrails for agent calls: quotas, rate limits and usage restrictions via the internal LLM gateway',
        },
        {
          pl: 'Ewaluacja agentów z testami regresji: prompty testowe i golden outputs weryfikowane przy każdej zmianie',
          en: 'Agent evaluation with regression checks: test prompts and golden outputs verified on every change',
        },
        {
          pl: 'Utrzymanie aplikacji Java (legacy) podczas migracji do nowej platformy AI',
          en: 'Maintained legacy Java applications during migration to the new AI-driven platform',
        },
      ],
      tech: ['Python', 'Java 11/21', 'Spring Boot 3.x/4.x', 'FastAPI', 'Pydantic', 'OpenAI', 'Anthropic Claude', 'LangChain', 'MCP', 'Qdrant', 'RAG', 'Jira', 'Confluence', 'Dell PowerScale SDK', 'AWS-compatible infrastructure', 'ISO 20022', 'PostgreSQL', 'Kafka', 'Docker', 'Kubernetes', 'Liquibase', 'Testcontainers', 'OAuth 2.0'],
    },
    {
      company: { pl: 'Roche (farmacja)', en: 'Roche (Pharma)' },
      role: 'Java Developer',
      period: { pl: '07.2024 — 05.2025', en: '07.2024 — 05.2025' },
      location: { pl: 'Wrocław', en: 'Wrocław' },
      description: {
        pl: 'Full-stack development dużego systemu farmaceutycznego ze szczególnym naciskiem na bezpieczeństwo i skalowalność.',
        en: 'Full-stack development of a large pharmaceutical system with a strong focus on security and scalability.',
      },
      highlights: [
        {
          pl: 'Refaktoryzacja i optymalizacja wydajności aplikacji — +35% efektywności',
          en: 'Refactoring and performance optimization — +35% application efficiency',
        },
        {
          pl: 'Backend Java 11/17 + Python z integracją AWS (Lambda, serverless): -25% kosztów infrastruktury',
          en: 'Java 11/17 + Python backend with AWS integration (Lambda, serverless): -25% infrastructure costs',
        },
        {
          pl: 'Reactive programming (Spring WebFlux) dla scenariuszy wysokiej konkurencji',
          en: 'Reactive programming (Spring WebFlux) for high-concurrency scenarios',
        },
        {
          pl: 'Testy JUnit 5: 85% pokrycia kodu + analiza bezpieczeństwa (GDPR)',
          en: 'JUnit 5 tests: 85% code coverage + GDPR security analysis',
        },
        {
          pl: 'AI-powered walidacja danych z wykorzystaniem modeli ML (Python)',
          en: 'AI-powered data validation using ML models (Python)',
        },
      ],
      tech: ['Java 11/17', 'Spring Boot', 'WebFlux', 'Python', 'React', 'PostgreSQL', 'DynamoDB', 'AWS'],
    },
    {
      company: { pl: 'Rockwell Automation', en: 'Rockwell Automation' },
      role: 'Java Developer',
      period: { pl: '12.2022 — 07.2024', en: '12.2022 — 07.2024' },
      location: { pl: 'Wrocław', en: 'Wrocław' },
      description: {
        pl: 'Enterprise automatyka przemysłowa: mikroserwisy, DevOps i infrastruktura chmurowa.',
        en: 'Enterprise industrial automation: microservices, DevOps and cloud infrastructure.',
      },
      highlights: [
        {
          pl: 'Optymalizacja pipeline’ów CI/CD (Jenkins): -30% czasu builda',
          en: 'CI/CD pipeline optimization (Jenkins): -30% build time',
        },
        {
          pl: '20+ konteneryzowanych mikroserwisów (Docker/Kubernetes) przetwarzających dane przemysłowe w czasie rzeczywistym',
          en: '20+ containerized microservices (Docker/Kubernetes) processing real-time industrial data',
        },
        {
          pl: 'Optymalizacja zapytań PostgreSQL/Oracle: +40% wydajności odczytu',
          en: 'PostgreSQL/Oracle query optimization: +40% read performance',
        },
        {
          pl: 'Distributed tracing (OpenTelemetry) dla obserwowalności systemu',
          en: 'Distributed tracing (OpenTelemetry) for system observability',
        },
        {
          pl: 'Automatyzacja zadań infrastrukturalnych (Bash/Linux): ~15 h/tyg. oszczędności',
          en: 'Infrastructure task automation (Bash/Linux): ~15 h/week saved',
        },
      ],
      tech: ['Java 8/11/17', 'Python', 'Vaadin', 'PostgreSQL', 'Oracle', 'Docker', 'K8s', 'Jenkins', 'OpenTelemetry'],
    },
    {
      company: { pl: 'EUVIC', en: 'EUVIC' },
      role: 'Java Developer',
      period: { pl: '04.2022 — 11.2022', en: '04.2022 — 11.2022' },
      location: { pl: 'Polska', en: 'Poland' },
      description: {
        pl: 'Full-stack development platformy edukacyjnej z infrastrukturą Azure.',
        en: 'Full-stack development of an education platform on Azure infrastructure.',
      },
      highlights: [
        {
          pl: 'Nowe rozwiązania modernizujące infrastrukturę: +50% skalowalności',
          en: 'New solutions modernizing infrastructure: +50% scalability',
        },
        {
          pl: 'Aplikacje full-stack: Java 11/17, React, TypeScript',
          en: 'Full-stack apps: Java 11/17, React, TypeScript',
        },
        {
          pl: 'Optymalizacja zapytań PostgreSQL dla 50K+ studentów',
          en: 'PostgreSQL query optimization for 50K+ students',
        },
        {
          pl: 'Azure DevOps: automatyzacja testów i deploymentów',
          en: 'Azure DevOps: automated testing and deployments',
        },
      ],
      tech: ['Java 11/17', 'React', 'TypeScript', 'PostgreSQL', 'Azure', 'JUnit 5'],
    },
    {
      company: { pl: 'Capgemini Polska', en: 'Capgemini Polska' },
      role: 'Java Developer',
      period: { pl: '09.2021 — 03.2022', en: '09.2021 — 03.2022' },
      location: { pl: 'Polska', en: 'Poland' },
      description: {
        pl: 'Mikroserwisy dla aplikacji bankowej — bezpieczeństwo i compliance (PCI-DSS).',
        en: 'Microservices for a banking application — security and compliance (PCI-DSS).',
      },
      highlights: [
        {
          pl: '15+ nowych mikroserwisów od podstaw — skalowalna, modularna architektura',
          en: '15+ new microservices from scratch — scalable, modular architecture',
        },
        {
          pl: 'Optymalizacja MySQL dla 1M+ transakcji dziennie',
          en: 'MySQL optimization for 1M+ transactions per day',
        },
        {
          pl: 'Circuit breakery (Resilience4j) dla odporności na błędy',
          en: 'Circuit breakers (Resilience4j) for fault tolerance',
        },
      ],
      tech: ['Java 8/11', 'React', 'MySQL', 'Docker', 'K8s', 'Resilience4j'],
    },
    {
      company: { pl: 'ELZAB', en: 'ELZAB' },
      role: 'Java Developer',
      period: { pl: '05.2021 — 08.2021', en: '05.2021 — 08.2021' },
      location: { pl: 'Polska', en: 'Poland' },
      description: {
        pl: 'Modernizacja systemów terminali płatniczych.',
        en: 'Modernization of payment terminal systems.',
      },
      highlights: [
        {
          pl: 'Modernizacja legacy: +30% niezawodności i szybkości transakcji',
          en: 'Legacy modernization: +30% reliability and transaction speed',
        },
        {
          pl: 'Automatyzacja procesów deploymentu (Bash): -40% czasu wdrożeń',
          en: 'Deployment process automation (Bash): -40% deployment time',
        },
        {
          pl: 'Testy JUnit + oceny podatności (PCI-DSS)',
          en: 'JUnit tests + vulnerability assessments (PCI-DSS)',
        },
      ],
      tech: ['Java 8/11', 'PostgreSQL', 'JUnit', 'Bash', 'Linux'],
    },
    {
      company: { pl: 'TROL INTERMEDIA • QNT • Jcommerce • AKE-ROBOTICS', en: 'TROL INTERMEDIA • QNT • Jcommerce • AKE-ROBOTICS' },
      role: 'Java Developer / PLC Programmer',
      period: { pl: '05.2016 — 04.2021', en: '05.2016 — 04.2021' },
      location: { pl: 'Polska', en: 'Poland' },
      description: {
        pl: 'Początki kariery: e-commerce (Java 8, PHP, JS, MS SQL), systemy bankowe (React, Oracle), dostępność WCAG 2.1 AAA oraz programowanie sterowników PLC (Siemens) dla motoryzacji.',
        en: 'Early career: e-commerce (Java 8, PHP, JS, MS SQL), banking systems (React, Oracle), WCAG 2.1 AAA accessibility and Siemens PLC programming for the automotive industry.',
      },
      highlights: [
        {
          pl: 'Mikroserwisy e-commerce obsługujące 50K+ użytkowników miesięcznie',
          en: 'E-commerce microservices serving 50K+ monthly users',
        },
        {
          pl: 'Systemy bankowe: Java 8, React, Oracle SQL + Docker/K8s/Jenkins',
          en: 'Banking systems: Java 8, React, Oracle SQL + Docker/K8s/Jenkins',
        },
        {
          pl: 'Automatyzacja przemysłowa: Siemens PLC/HMI (motoryzacja)',
          en: 'Industrial automation: Siemens PLC/HMI (automotive)',
        },
      ],
      tech: ['Java 8', 'PHP', 'JavaScript', 'React', 'PLC/HMI'],
    },
  ],

  skillGroups: [
    {
      category: { pl: 'AI / ML / LLM', en: 'AI / ML / LLM' },
      items: [
        { name: { pl: 'RAG pipelines & architektura', en: 'RAG pipelines & architecture' }, level: 95 },
        { name: { pl: 'LLM Agents + MCP', en: 'LLM Agents + MCP' }, level: 90 },
        { name: { pl: 'OpenAI GPT-4 / o1, Claude', en: 'OpenAI GPT-4 / o1, Claude' }, level: 95 },
        { name: { pl: 'LangChain / LlamaIndex / CrewAI', en: 'LangChain / LlamaIndex / CrewAI' }, level: 85 },
        { name: { pl: 'Vector DB (Qdrant, Pinecone, Weaviate)', en: 'Vector DB (Qdrant, Pinecone, Weaviate)' }, level: 90 },
        { name: { pl: 'Embeddings & semantic search', en: 'Embeddings & semantic search' }, level: 90 },
        { name: { pl: 'Prompt Engineering', en: 'Prompt Engineering' }, level: 90 },
      ],
    },
    {
      category: { pl: 'Języki', en: 'Languages' },
      items: [
        { name: { pl: 'Python (AI/ML, backend, data)', en: 'Python (AI/ML, backend, data)' }, level: 92 },
        { name: { pl: 'Java (8/11/17/21)', en: 'Java (8/11/17/21)' }, level: 90 },
        { name: { pl: 'JavaScript / TypeScript', en: 'JavaScript / TypeScript' }, level: 75 },
        { name: { pl: 'SQL', en: 'SQL' }, level: 85 },
      ],
    },
    {
      category: { pl: 'Backend & frameworki', en: 'Backend & frameworks' },
      items: [
        { name: { pl: 'Spring Boot 3.x / Cloud / Security', en: 'Spring Boot 3.x / Cloud / Security' }, level: 90 },
        { name: { pl: 'FastAPI / Flask', en: 'FastAPI / Flask' }, level: 85 },
        { name: { pl: 'REST & mikroserwisy', en: 'REST & microservices' }, level: 90 },
        { name: { pl: 'Apache Kafka (event-driven)', en: 'Apache Kafka (event-driven)' }, level: 80 },
        { name: { pl: 'Reactive (WebFlux)', en: 'Reactive (WebFlux)' }, level: 75 },
      ],
    },
    {
      category: { pl: 'Bazy danych', en: 'Databases' },
      items: [
        { name: { pl: 'PostgreSQL (optymalizacja)', en: 'PostgreSQL (optimization)' }, level: 88 },
        { name: { pl: 'MongoDB / DynamoDB', en: 'MongoDB / DynamoDB' }, level: 80 },
        { name: { pl: 'Oracle / MySQL', en: 'Oracle / MySQL' }, level: 82 },
      ],
    },
    {
      category: { pl: 'Cloud & DevOps', en: 'Cloud & DevOps' },
      items: [
        { name: { pl: 'AWS (Lambda, S3, SageMaker, Bedrock)', en: 'AWS (Lambda, S3, SageMaker, Bedrock)' }, level: 85 },
        { name: { pl: 'Azure & Azure AI', en: 'Azure & Azure AI' }, level: 75 },
        { name: { pl: 'Docker & Kubernetes', en: 'Docker & Kubernetes' }, level: 85 },
        { name: { pl: 'CI/CD (Jenkins, GitHub Actions)', en: 'CI/CD (Jenkins, GitHub Actions)' }, level: 85 },
        { name: { pl: 'Terraform (IaC)', en: 'Terraform (IaC)' }, level: 70 },
      ],
    },
    {
      category: { pl: 'Testy & bezpieczeństwo', en: 'Testing & security' },
      items: [
        { name: { pl: 'JUnit 5 / Mockito / Pytest', en: 'JUnit 5 / Mockito / Pytest' }, level: 88 },
        { name: { pl: 'OWASP Top 10, GDPR, PCI-DSS', en: 'OWASP Top 10, GDPR, PCI-DSS' }, level: 82 },
        { name: { pl: 'JWT, OAuth 2.0, SSL/TLS', en: 'JWT, OAuth 2.0, SSL/TLS' }, level: 80 },
      ],
    },
  ],

  education: [
    {
      degree: {
        pl: 'Master — Computer Science: AI i Machine Learning',
        en: 'Master’s Degree — Computer Science: AI & Machine Learning',
      },
      school: { pl: 'WSB University, Wrocław', en: 'WSB University, Wrocław' },
      period: { pl: '2025 — obecnie', en: '2025 — Present' },
      note: { pl: 'Deep Learning, NLP, aplikacje LLM', en: 'Deep Learning, NLP, LLM applications' },
    },
    {
      degree: { pl: 'Master — Project Management', en: 'Master’s Degree — Project Management' },
      school: { pl: 'Akademia Ekonomiczna, Katowice', en: 'University of Economics, Katowice' },
      period: { pl: '2012 — 2013', en: '2012 — 2013' },
      note: { pl: 'Praca dyplomowa: Agile w rozwoju oprogramowania', en: 'Thesis: Agile methodologies in software development' },
    },
    {
      degree: { pl: 'Inżynier — Automatyka i Robotyka', en: 'B.Eng. — Automatic Control and Robotics' },
      school: { pl: 'Politechnika Śląska, Gliwice', en: 'Silesian University of Technology, Gliwice' },
      period: { pl: '2007 — 2010', en: '2007 — 2010' },
      note: { pl: 'Automatyka przemysłowa, układy sterowania', en: 'Industrial automation, control systems' },
    },
  ],

  certifications: [
    { name: { pl: 'Cyber Security — Red Team', en: 'Cyber Security — Red Team' }, issuer: 'HackerU', year: '2023' },
    { name: { pl: 'Cyber Security — Blue Team', en: 'Cyber Security — Blue Team' }, issuer: 'HackerU', year: '2023' },
    { name: { pl: 'Bootcamp PRO: Multithreading w Java', en: 'Bootcamp PRO: Java Multithreading' }, issuer: 'Codemy', year: '2022' },
    { name: { pl: 'Bootcamp PRO: Spring & Hibernate', en: 'Bootcamp PRO: Spring & Hibernate' }, issuer: 'Codemy', year: '2022' },
    { name: { pl: 'Java Developer Plus Bootcamp', en: 'Java Developer Plus Bootcamp' }, issuer: 'Codemy', year: '2021' },
  ],

  // Grupy projektów — projekty z tym samym groupId tworzą jeden wspólny system
  projectGroups: [
    {
      id: 'iso-rag',
      title: {
        pl: 'ISO RAG — jeden system, pięć komponentów',
        en: 'ISO RAG — one system, five components',
      },
      description: {
        pl: 'Pięć repozytoriów tworzy jeden spójny system RAG do interpretacji standardów ISO 20022 / ISO 8583. Łańcuch: document-to-markdown zamienia pliki źródłowe na Markdown w S3/MinIO, RagIngestion robi chunking + embeddingi do Qdranta, RagMcpServer wystawia bazę wiedzy jako tool\'e MCP, Copilot to wieloagentowy backend (LangGraph + Celery/Redis), a React UI — front czatu. Każdy komponent mówi z poprzednim wyłącznie przez sieć.',
        en: 'Five repositories form one coherent RAG system for interpreting ISO 20022 / ISO 8583 standards. The chain: document-to-markdown turns source files into Markdown in S3/MinIO, RagIngestion chunks and embeds them into Qdrant, RagMcpServer exposes the knowledge base as MCP tools, the Copilot is the multi-agent backend (LangGraph + Celery/Redis), and the React UI is the chat frontend. Every component talks to the previous one only over the network.',
      },
    },
    {
      id: 'a2a-branch',
      title: {
        pl: 'Gałąź A2A / AG-UI — interoperacyjność agentów',
        en: 'A2A / AG-UI branch — agent interoperability',
      },
      description: {
        pl: 'Opcjonalna, równoległa ścieżka głównego łańcucha (lub zamiast warstwy Copilot + UI): AgentA2A wystawia agenta ReAct protokołem A2A (HTTP + gRPC), AgUiAdapter tłumaczy żądania AG-UI na wywołania A2A, a RagClient jest lekkim klientem czatu deweloperskiego do weryfikacji RAG. Każdy serwis jest samodzielny — rozmowa wyłącznie przez sieć.',
        en: 'An optional parallel branch of the main chain (or a replacement for the Copilot + UI layer): AgentA2A serves a ReAct agent over the A2A protocol (HTTP + gRPC), the AgUiAdapter translates AG-UI requests into A2A calls, and RagClient is a lightweight developer chat client for validating RAG. Every service is self-contained — network-only communication.',
      },
    },
  ],

  projects: [
    {
      title: 'Document to Markdown Pipeline',
      description: {
        pl: 'ETL konwertujący dokumenty biurowe (PDF, DOCX, XLSX, TXT) na Markdown z metadanymi — wejście/wyjście S3/MinIO lub lokalne, karmiący bazy wiedzy systemu RAG.',
        en: 'ETL converting office documents (PDF, DOCX, XLSX, TXT) into Markdown with metadata — S3/MinIO or local I/O, feeding the knowledge bases of the RAG system.',
      },
      highlights: [
        {
          pl: 'Rozdzielone etapy load → parser → parse → save, wybór parsera po rozszerzeniu pliku',
          en: 'Separate load → parser → parse → save stages, parser selected by file extension',
        },
        {
          pl: 'Profile YAML scalone z plikiem domyślnym + nadpisywanie flagami CLI, walidacja Pydantic na każdym kroku',
          en: 'YAML profiles merged with a shared default file + CLI flag overrides, Pydantic validation at every step',
        },
        {
          pl: 'Strukturalne wyniki błędów zamiast nieobsłużonych wyjątków, pełny log; wyjście Markdown + metadane JSON',
          en: 'Structured error outcomes instead of unhandled exceptions, full logging; Markdown + JSON metadata output',
        },
        {
          pl: 'Docker z instalacją prywatnego CA (root-ca.pem) pod TLS S3/MinIO',
          en: 'Docker image with private CA (root-ca.pem) installation for S3/MinIO TLS',
        },
      ],
      tech: ['Python', 'Pydantic', 'PyYAML', 'boto3', 'pypdf', 'python-docx', 'openpyxl', 'pandas', 'Docker'],
      url: 'https://github.com/AdamSobieraj/document-to-markdown-pipeline',
      openSource: true,
      groupId: 'iso-rag',
    },
    {
      title: 'RAG Ingestion — Chunking & Embeddings ETL',
      description: {
        pl: 'Serwis ETL budujący bazę wiedzy ISO 20022: wczytuje Markdown z S3/MinIO, dzieli na chunki (4 strategie), liczy embeddings i zapisuje wektory z metadanymi w Qdrancie. Uruchamiany raz na nowy zbiór dokumentów.',
        en: 'ETL service building the ISO 20022 knowledge base: loads Markdown from S3/MinIO, chunks it (4 strategies), computes embeddings and writes vectors with metadata to Qdrant. Run once per new document set.',
      },
      highlights: [
        {
          pl: 'Cztery strategie chunkingu: fixed-size, sentence-based, semantic chunker i agentic (chunking sterowany LLM)',
          en: 'Four chunking strategies: fixed-size, sentence-based, semantic chunker and agentic (LLM-driven chunking)',
        },
        {
          pl: 'Zestaw eksperymentów mierzący jakość i koszt każdej strategii; thesis pipeline: eksperymenty → statystyki → eksport CSV/LaTeX',
          en: 'Experiment suite measuring the quality and cost of each strategy; thesis pipeline: experiments → statistics → CSV/LaTeX export',
        },
        {
          pl: 'Architektura heksagonalna (ports & adapters): kontrakty typing.Protocol, jeden composition root, fake implementations w testach',
          en: 'Hexagonal (ports & adapters) architecture: typing.Protocol contracts, single composition root, fake implementations in tests',
        },
        {
          pl: 'BM25 sparse index, maskowanie PII (structlog), metryki w Postgres lub JSONL — best-effort, brak bazy nie przerywa pipeline',
          en: 'BM25 sparse index, PII masking (structlog), metrics in Postgres or JSONL — best-effort, a missing DB never breaks the pipeline',
        },
      ],
      tech: ['Python', 'LangChain', 'Qdrant', 'boto3', 'PostgreSQL', 'Pydantic', 'structlog'],
      url: 'https://github.com/AdamSobieraj/PYTHON-RagIngestion',
      openSource: true,
      groupId: 'iso-rag',
    },
    {
      title: 'RAG MCP Server (Retrieval)',
      description: {
        pl: 'Serwer MCP wystawiający bazę wiedzy ISO 20022 jako tool\'e: wyszukiwanie wektorowe/hybrydowe w Qdrancie oraz pobieranie dokumentów źródłowych z S3/MinIO. Serce całego łańcucha — konsumenci znają go tylko przez sieć.',
        en: 'MCP server exposing the ISO 20022 knowledge base as tools: vector/hybrid search on Qdrant plus source-document retrieval from S3/MinIO. The heart of the chain — consumers know it only through the network.',
      },
      highlights: [
        {
          pl: 'Tool\'i MCP: query_knowledge_base (dense/hybrid, top_k, strategia) + get_s3_markdown_document(_range)',
          en: 'MCP tools: query_knowledge_base (dense/hybrid, top_k, strategy) + get_s3_markdown_document(_range)',
        },
        {
          pl: 'Hybrydne wyszukiwanie: dense + sparse BM25 scalane algorytmem RRF',
          en: 'Hybrid retrieval: dense + sparse BM25 fused with RRF',
        },
        {
          pl: 'Jeden kod serwera, trzy transports (stdio / HTTP streamable / SSE) wybierane flagami CLI',
          en: 'One server codebase, three transports (stdio / HTTP streamable / SSE) selected via CLI flags',
        },
        {
          pl: 'SSRF guard na URL-ach, maskowanie PII, metryki per-turn w Postgres lub JSONL',
          en: 'SSRF guard on URLs, PII masking, per-turn metrics in Postgres or JSONL',
        },
      ],
      tech: ['Python', 'FastMCP', 'Qdrant', 'S3/MinIO', 'PostgreSQL', 'pydantic-settings', 'structlog'],
      url: 'https://github.com/AdamSobieraj/PYTHON-RagMcpServer',
      openSource: true,
      groupId: 'iso-rag',
    },
    {
      title: 'ISO Insight — Document Analyst Copilot',
      description: {
        pl: 'Wieloagentowy asystent AI (read-only) do interpretacji protokołów bankowych (ISO 20022, ISO 8583) — analiza wymagań, wykrywanie luk compliance i śledzenie zmian wersji.',
        en: 'Multi-agent, read-only AI assistant for interpreting banking protocols (ISO 20022, ISO 8583) — requirement analysis, compliance gap detection and version-change tracking.',
      },
      highlights: [
        {
          pl: 'Wieloagentowy pipeline LangGraph (13 węzłów): orkiestracja, analiza luk, ocena ryzyka, pętla refleksji/krytyka i eskalacja oparta na pewności',
          en: 'LangGraph multi-agent pipeline (13 nodes): orchestration, gap analysis, risk assessment, reflection/critic loop and confidence-based escalation',
        },
        {
          pl: 'Asynchroniczne przetwarzanie (Celery + Redis): długie analizy nie blokują i nie przerywają połączenia HTTP (odpowiedź 202 + task_id)',
          en: 'Asynchronous processing (Celery + Redis): long analyses never block or drop the HTTP connection (202 response + task_id)',
        },
        {
          pl: 'Per-ISO RAG routing: izolowane bazy wiedzy (ISO 20022 / ISO 8583) + integracje MCP (RAG, Jira, Confluence)',
          en: 'Per-ISO RAG routing: isolated knowledge bases (ISO 20022 / ISO 8583) + MCP integrations (RAG, Jira, Confluence)',
        },
        {
          pl: 'Guardrails anti-PII i prompt-injection (blokada przed enqueue), walidacja dowodów, audit log i śledzenie Langfuse',
          en: 'PII & prompt-injection guardrails (blocked before enqueue), evidence validation, audit log and Langfuse tracing',
        },
      ],
      tech: ['Python', 'FastAPI', 'LangGraph', 'Celery', 'Redis', 'MCP', 'Langfuse', 'Docker'],
      url: 'https://github.com/AdamSobieraj/PYTHON_Document_Analyst_Copilot',
      openSource: true,
      groupId: 'iso-rag',
    },
    {
      title: 'ISO Insight — React Chat UI',
      description: {
        pl: 'Frontend (SPA) systemu ISO Insight — asynchroniczne zapytania do multi-agentowego backendu, odpowiedzi z cytowaniem źródeł i podglądem stanu zadania.',
        en: 'SPA frontend of the ISO Insight system — asynchronous queries to the multi-agent backend, cited answers and live task-status tracking.',
      },
      highlights: [
        {
          pl: 'Architektura heksagonalna (ports & adapters): domain i kontrakty niezależne od aplikacji, jedno miejsce składania (bootstrap.ts)',
          en: 'Hexagonal (ports & adapters) architecture: domain and contracts independent from the app, single wiring point (bootstrap.ts)',
        },
        {
          pl: 'Podgląd cyklu życia zadania (QUEUED → RUNNING → SUCCESS/FAILURE) + status health backendu odświeżany co 30 s',
          en: 'Live task-lifecycle view (QUEUED → RUNNING → SUCCESS/FAILURE) + backend health status polled every 30 s',
        },
        {
          pl: 'Odpowiedzi Markdown z badge pewności, rozwijanym źródłami i read-only audit logiem; multi-turn z lokalną persistencją',
          en: 'Markdown answers with a confidence badge, collapsible sources and a read-only audit log; multi-turn with local persistence',
        },
        {
          pl: 'Multi-stage Docker: build Node → nginx z reverse proxy do API (zero CORS)',
          en: 'Multi-stage Docker: Node build → nginx with reverse proxy to the API (zero CORS)',
        },
      ],
      tech: ['React', 'Vite', 'TypeScript', 'TanStack Query', 'zod', 'Tailwind CSS', 'Docker'],
      url: 'https://github.com/AdamSobieraj/REACT_RAG_Document_ui',
      openSource: true,
      groupId: 'iso-rag',
    },
    {
      title: 'A2A Agent — ReAct (Google ADK)',
      description: {
        pl: 'Agent ReAct (google-adk) korzystający z tool\'i MCP serwera RagMcpServer, wystawiony przez protokół A2A: HTTP (JSON-RPC + REST) i gRPC (1.0 + kompatybilne 0.3). Samodzielny serwis — rozmawia z resztą platformy wyłącznie przez sieć.',
        en: 'ReAct agent (google-adk) using the RagMcpServer MCP tools, served over the A2A protocol: HTTP (JSON-RPC + REST) and gRPC (1.0 + compatible 0.3). Self-contained service — talks to the rest of the platform only over the network.',
      },
      highlights: [
        {
          pl: 'Protokół A2A: JSON-RPC, REST oraz gRPC 1.0 z endpointem kompatybilnym 0.3',
          en: 'A2A protocol: JSON-RPC, REST and gRPC 1.0 with a compatible 0.3 endpoint',
        },
        {
          pl: 'Agent ReAct (google-adk) z toolami MCP; metryki w Postgres, tracing w Langfuse',
          en: 'ReAct agent (google-adk) with MCP tools; metrics in Postgres, tracing in Langfuse',
        },
        {
          pl: 'Architektura heksagonalna: ports (typing.Protocol) bez importów infrastruktury, adapters jako jedyna warstwa vendor SDK',
          en: 'Hexagonal architecture: ports (typing.Protocol) with zero infrastructure imports, adapters as the only vendor-SDK layer',
        },
        {
          pl: 'Composition root (bootstrap.py): config → adapters → Depends → app factory — jedyne miejsce składania implementacji',
          en: 'Composition root (bootstrap.py): config → adapters → Depends → app factory — the single place wiring implementations',
        },
      ],
      tech: ['Python', 'Google ADK', 'A2A', 'MCP', 'gRPC', 'FastAPI', 'PostgreSQL', 'Langfuse'],
      url: 'https://github.com/AdamSobieraj/PYTHON-AgentA2A',
      openSource: true,
      groupId: 'a2a-branch',
    },
    {
      title: 'RAG Client — LangGraph Developer Chat',
      description: {
        pl: 'Interaktywny klient czatu deweloperskiego: agent LangGraph ReAct (ChatOpenAI + tools) wywołujący tool\'i bazy wiedzy przez MCP (HTTP / SSE / stdio). Weryfikacja RAG bez frontendu.',
        en: 'Interactive developer chat client: a LangGraph ReAct agent (ChatOpenAI + tools) invoking the knowledge-base tools over MCP (HTTP / SSE / stdio). RAG validation without a frontend.',
      },
      highlights: [
        {
          pl: 'Agent LangGraph ReAct pobierający tool\'i MCP w runtime',
          en: 'LangGraph ReAct agent fetching MCP tools at runtime',
        },
        {
          pl: 'Trany transportsów MCP konfigurowalny envem: HTTP, SSE lub stdio (lokalny subprocess)',
          en: 'MCP transport configurable via env: HTTP, SSE or stdio (local subprocess)',
        },
        {
          pl: 'Metryki per-turn best-effort: Postgres albo JSONL — brak bazy nie przerywa czatu',
          en: 'Best-effort per-turn metrics: Postgres or JSONL — a missing DB never interrupts the chat',
        },
      ],
      tech: ['Python', 'LangGraph', 'MCP', 'PostgreSQL'],
      url: 'https://github.com/AdamSobieraj/PYTHON-RagClient',
      openSource: true,
      groupId: 'a2a-branch',
    },
    {
      title: 'AG-UI → A2A Adapter',
      description: {
        pl: 'Standalone adapter FastAPI tłumaczący żądania protokołu AG-UI (RunAgentInput) na wywołania A2A wobec agenta AgentA2A; odpowiedź zwracana jako strumień SSE lub NDJSON — wybór po nagłówku Accept.',
        en: 'Standalone FastAPI adapter translating AG-UI protocol requests (RunAgentInput) into A2A calls against the AgentA2A agent; responses streamed as SSE or NDJSON — selected by the Accept header.',
      },
      highlights: [
        {
          pl: 'Most A2A → AG-UI: normalizacja stanów zadania i mapowanie eventów protokołu',
          en: 'A2A → AG-UI bridge: task-state normalization and protocol event mapping',
        },
        {
          pl: 'Strumieniowanie SSE lub NDJSON wg nagłówka Accept',
          en: 'SSE or NDJSON streaming selected by the Accept header',
        },
        {
          pl: 'SSRF guard na cel A2A; maskowanie PII/secrets przed trafieniem do logu (processor structlog)',
          en: 'SSRF guard on the A2A target; PII/secret masking before they reach the log (structlog processor)',
        },
        {
          pl: 'Request-id middleware, mapowanie domain errors → HTTP, /healthz + /readyz',
          en: 'Request-id middleware, domain-error → HTTP mapping, /healthz + /readyz',
        },
      ],
      tech: ['Python', 'FastAPI', 'AG-UI', 'A2A', 'Pydantic', 'structlog'],
      url: 'https://github.com/AdamSobieraj/PYTHON-AgUiAdapter',
      openSource: true,
      groupId: 'a2a-branch',
    },
    {
      title: 'ISO RAG — Kubernetes Infrastructure',
      description: {
        pl: 'Warstwa wdrożeniowa systemu ISO Insight — cały stos (UI, backend, workery, agent MCP, Qdrant, MinIO, PostgreSQL, Redis) w jednym klastrze Kubernetes; samo pakowanie i orkiestracja, bez kodu aplikacyjnego.',
        en: 'Deployment layer of the ISO Insight system — the full stack (UI, backend, workers, MCP agent, Qdrant, MinIO, PostgreSQL, Redis) in one Kubernetes cluster; packaging and orchestration only, no application code.',
      },
      highlights: [
        {
          pl: 'Kustomize (base + overlays local/prod): manifesty niezależne od środowiska, overlay tylko transformuje — tagi obrazów, Ingress z TLS (cert-manager), HPA, default-deny NetworkPolicy',
          en: 'Kustomize (base + local/prod overlays): environment-agnostic manifests, overlays only transform — image tags, TLS Ingress (cert-manager), HPA, default-deny NetworkPolicy',
        },
        {
          pl: 'Scaling: HPA dla workerów Celery (1–5) i agenta MCP (1–3); API celowo 1 replika (in-process checkpointer LangGraph), warstwa danych — StatefulSety z PVC',
          en: 'Scaling: HPA for Celery workers (1–5) and MCP agent (1–3); API pinned to 1 replica (in-process LangGraph checkpointer), data tier as StatefulSets with PVCs',
        },
        {
          pl: 'Joby inicjalizacyjne (bakiety MinIO, DDL Postgres) blokują gotowość zależnych serwisów; readiness API czeka na broker Redis; LLM i Atlassian jako ExternalName Services',
          en: 'Init Jobs (MinIO buckets, Postgres DDL) gate dependent services’ readiness; API readiness waits on the Redis broker; LLM and Atlassian as ExternalName Services',
        },
        {
          pl: 'Sekrety gitignorowane (*.secrets.env, wersjonowane tylko szablony .example) aplikowane jako k8s Secrets; ResourceQuota + LimitRange + PDB; Makefile: build / secrets / deploy-local / up / destroy',
          en: 'Gitignored secrets (*.secrets.env, only .example templates tracked) applied as k8s Secrets; ResourceQuota + LimitRange + PDBs; Makefile: build / secrets / deploy-local / up / destroy',
        },
      ],
      tech: ['Kubernetes', 'Kustomize', 'Docker', 'cert-manager', 'Qdrant', 'MinIO', 'PostgreSQL', 'Redis', 'kubectl', 'GNU Make'],
      url: 'https://github.com/AdamSobieraj/INFRA-RAG-kubernetes',
      openSource: true,
    },
    {
      title: 'PDF Parse Bench — Parser Benchmark',
      description: {
        pl: 'Modularna platforma benchmarkująca parsery PDF (marker, docling, kreuzberg, pymupdf4llm, markitdown, azure, mineru) pod kątem budowy systemów RAG: jakość Markdown i tabel, czas, OCR skanów, CPU vs GPU.',
        en: 'Modular benchmark platform comparing PDF parsers (marker, docling, kreuzberg, pymupdf4llm, markitdown, azure, mineru) for building RAG systems: Markdown and table quality, timing, OCR on scans, CPU vs GPU.',
      },
      highlights: [
        {
          pl: 'Uniformny interfejs BaseDocumentParser — fair porównanie parserów plug-and-play',
          en: 'Uniform BaseDocumentParser interface — fair, plug-and-play parser comparison',
        },
        {
          pl: 'Porównanie side-by-side: jakość Markdown, radzenie sobie z tabelami, liczenie znaków/elementów',
          en: 'Side-by-side comparison: Markdown quality, table handling, character/element counts',
        },
        {
          pl: 'Czas z precyzją milisekundową; testy OCR na skanach; benchmark CPU vs GPU dla Doclinga',
          en: 'Millisecond-precision timing; OCR tests on scanned PDFs; CPU vs GPU benchmark for Docling',
        },
        {
          pl: 'Ciężłe zależności ML parserów instalowane ad-hoc — rdzeń lean (langchain-core + psutil), testy logiki w CI',
          en: 'Heavy ML parser deps installed ad-hoc — lean core (langchain-core + psutil), logic tests in CI',
        },
      ],
      tech: ['Python', 'Docling', 'Marker', 'PyMuPDF4LLM', 'MinerU', 'MarkItDown', 'Azure AI Document Intelligence', 'Kreuzberg'],
      url: 'https://github.com/AdamSobieraj/PYTHON-leaderboard',
      openSource: true,
    },
  ],

  languages: [
    { name: { pl: 'Polski', en: 'Polish' }, level: { pl: 'język ojczysty', en: 'native' } },
    { name: { pl: 'Angielski', en: 'English' }, level: { pl: 'B2/C1 — zawodowy', en: 'B2/C1 — professional' } },
  ],
};
