export interface Project {
  id: string;
  number: string;
  name: string;
  category: string;
  role: string;
  description: string;
  longDescription: string;
  problem: string;
  solution: string;
  architecture: string;
  contributions: string[];
  technologies: string[];
  color: string;
  accentColor: string;
}

export const projects: Project[] = [
  {
    id: 'farallon',
    number: '01',
    name: 'FARALLON',
    category: 'Healthcare Insurance Platform',
    role: 'Full-Stack Developer',
    description: 'A multi-tenant healthcare platform designed to manage insurance claims and healthcare data efficiently at scale.',
    longDescription: 'Farallon is a sophisticated multi-tenant healthcare platform built to handle insurance claims processing, medical data management, and cross-system healthcare communications. The platform supports multiple healthcare organizations with isolated data environments while maintaining a shared infrastructure for cost efficiency.',
    problem: 'Healthcare organizations needed a unified platform to manage complex insurance claims workflows across multiple tenants, with strict data isolation requirements, real-time communication capabilities, and integration with existing HL7-based healthcare systems.',
    solution: 'Built a robust multi-tenant architecture using Django that enforces strict data boundaries between tenants. Implemented HL7 messaging integration via Mirth Connect for interoperability with legacy healthcare systems. Added real-time communication layers using WebSockets for instant updates on claim status changes.',
    architecture: 'Multi-tenant Django backend with PostgreSQL row-level security, Mirth Connect middleware for HL7 translation, WebSocket server for real-time events, and a React frontend for claims management dashboards.',
    contributions: [
      'Built a multi-tenant healthcare system using Django with strict data isolation',
      'Optimized PostgreSQL for large-scale medical data processing and complex queries',
      'Automated healthcare workflows reducing manual processing overhead',
      'Integrated HL7 messaging using Mirth Connect for system interoperability',
      'Implemented real-time claim status communication using WebSockets',
    ],
    technologies: ['Django', 'PostgreSQL', 'Mirth Connect', 'WebSockets', 'Python', 'React'],
    color: 'from-blue-500/10 to-cyan-500/5',
    accentColor: '#3b82f6',
  },
  {
    id: 'ayushya',
    number: '02',
    name: 'AYUSHYA',
    category: 'AI-Powered Medical Platform',
    role: 'Backend Developer',
    description: 'An AI-powered application combining backend services, medical assistance intelligence, and real-time voice interaction.',
    longDescription: 'Ayushya is an advanced AI-powered medical assistance platform that combines the power of large language models with real-time voice interaction, making healthcare guidance more accessible. The system uses FastAPI for high-performance async backend services and integrates OpenAI APIs for intelligent medical information processing.',
    problem: 'Patients needed accessible medical guidance outside of clinical settings. Traditional chatbots lacked the sophistication to handle medical queries accurately, and there was no real-time voice interaction capability in existing solutions.',
    solution: 'Designed a high-performance async backend with FastAPI that integrates OpenAI APIs for intelligent medical assistance. Implemented bidirectional WebSocket connections for real-time voice interaction, with robust authentication and validation ensuring data security.',
    architecture: 'FastAPI async backend with PostgreSQL for structured medical data, WebSocket server for real-time voice streaming, OpenAI API integration for intelligence, JWT-based authentication, and a secure API gateway.',
    contributions: [
      'Developed high-performance async backend services using FastAPI',
      'Designed scalable PostgreSQL data architecture for medical records',
      'Integrated OpenAI APIs for intelligent medical assistance',
      'Implemented real-time voice interaction using WebSockets',
      'Designed secure API architecture with authentication and validation',
    ],
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'OpenAI', 'WebSockets', 'JWT'],
    color: 'from-violet-500/10 to-purple-500/5',
    accentColor: '#8b5cf6',
  },
  {
    id: 'shopq',
    number: '03',
    name: 'SHOPQ',
    category: 'E-Commerce Backend Platform',
    role: 'Backend Developer',
    description: 'A comprehensive backend system supporting users, orders, payments, delivery, notifications, and post-purchase workflows.',
    longDescription: 'ShopQ is a full-featured e-commerce backend platform engineered to handle the complete lifecycle of online retail operations. From user management to order processing, payment integration, delivery tracking, and complex post-purchase scenarios like returns, replacements, and cancellations — ShopQ provides a reliable foundation for e-commerce applications.',
    problem: 'E-commerce platforms require complex orchestration across multiple third-party services (payments, logistics, notifications) while maintaining data consistency and supporting complex workflows for returns, cancellations, and replacements.',
    solution: 'Built a modular backend architecture with clean separation between user management, order processing, payment integration, and delivery tracking. Implemented event-driven workflows for post-purchase scenarios and a unified notification system across multiple channels.',
    architecture: 'Python/REST API backend with PostgreSQL for transactional data, Razorpay integration for payments, Shiprocket for logistics, multi-channel notification service (SMS/WhatsApp/Email/Push), and workflow engine for order lifecycle management.',
    contributions: [
      'Built comprehensive user and order management systems',
      'Integrated Razorpay payment gateway with webhook handling',
      'Integrated Shiprocket delivery API for logistics management',
      'Built unified SMS, WhatsApp, Email, and Push notification systems',
      'Implemented return, replacement, and cancellation workflows',
    ],
    technologies: ['Python', 'PostgreSQL', 'Razorpay', 'Shiprocket', 'REST APIs', 'FastAPI'],
    color: 'from-emerald-500/10 to-teal-500/5',
    accentColor: '#10b981',
  },
  {
    id: 'local-knowledge-rag',
    number: '04',
    name: 'LOCAL KNOWLEDGE RAG',
    category: 'AI / RAG / Full Stack',
    role: 'Full-Stack Developer',
    description: 'A full-stack AI-powered document research assistant that lets users upload documents, create knowledge notebooks, and query them using a local Retrieval-Augmented Generation pipeline.',
    longDescription: 'Local Knowledge RAG is a complete, privacy-first document research assistant built around a local RAG pipeline. Users upload PDFs, DOCX, TXT, or Markdown files into notebook-organized knowledge bases. The system extracts and chunks document content, generates vector embeddings via Sentence Transformers, and stores them in PostgreSQL with pgvector for semantic search. When a user asks a question, the backend retrieves the most relevant chunks and supplies them as context to a local LLM through Ollama, returning an accurate answer with source citations — all running entirely on local infrastructure with no external API calls.',
    problem: 'Existing AI research tools depend on cloud LLM APIs, raising privacy and cost concerns when handling sensitive internal documents. Teams needed a way to query their own document collections intelligently without sending data to third-party services, while retaining full conversation history and clear source attribution.',
    solution: 'Built a fully local RAG pipeline using FastAPI, PostgreSQL with pgvector, Sentence Transformers for embedding generation, and Ollama for local LLM inference. The React frontend provides a notebook-based UI for document management and conversational querying. JWT authentication secures the multi-user environment, and Alembic manages database schema migrations.',
    architecture: 'React frontend communicating with a FastAPI async backend. Uploaded documents are processed through a text extraction and chunking pipeline. Chunks are embedded using Sentence Transformers and stored in PostgreSQL with pgvector. At query time, a semantic search retrieves the top-k relevant chunks, which are injected as context into a prompt sent to a locally running Ollama LLM. The generated answer, along with source citations, is returned to the React UI.',
    contributions: [
      'Designed and implemented the end-to-end local RAG pipeline from document ingestion to answer generation',
      'Built a text extraction and chunking pipeline supporting PDF, DOCX, TXT, and Markdown formats',
      'Integrated Sentence Transformers for local embedding generation and pgvector for semantic similarity search',
      'Connected Ollama for fully local LLM inference with context-aware prompting and source citations',
      'Developed a notebook-based document organisation system with conversation history and JWT authentication',
    ],
    technologies: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'pgvector', 'Ollama', 'Sentence Transformers', 'SQLAlchemy', 'Tailwind CSS', 'JWT'],
    color: 'from-amber-500/10 to-orange-500/5',
    accentColor: '#f59e0b',
  },
  {
    id: 'ai-voice-agent',
    number: '05',
    name: 'AI VOICE AGENT',
    category: 'AI / Voice / Full Stack',
    role: 'Full-Stack Developer',
    description: 'A healthcare-focused AI voice automation platform that makes autonomous outbound calls to insurance IVR systems, navigates menus, collects claim data, and returns structured results — all without human intervention.',
    longDescription: 'AI Voice Agent is a production-grade platform built to eliminate manual insurance verification calls in healthcare. Users configure call templates describing the information to collect — claim status, payment details, denial reasons — then upload batches of calls via CSV. The system schedules and dispatches each call through RabbitMQ to an AI voice service that initiates an outbound Twilio call, streams live IVR audio over WebSockets, and drives a real-time pipeline of speech-to-text, LLM-based decision making, and text-to-speech to autonomously navigate the IVR. Collected data is written back to PostgreSQL with a full call transcript and recording.',
    problem: 'Healthcare staff spend significant time manually calling insurance payer IVR systems to check claim status, entering policy numbers through keypad prompts, listening to automated responses, and transcribing results. The process is repetitive, error-prone, and difficult to scale — but the rigid, menu-driven nature of IVR systems makes straightforward automation challenging.',
    solution: 'Built an event-driven microservice architecture where a FastAPI API service handles templates, batches, and results while a separate AI voice service handles the real-time call logic. RabbitMQ decouples dispatch from processing. Each live call streams audio from Twilio into a WebSocket pipeline — STT transcribes the IVR prompt, the LLM decides the next action (speak or send DTMF), and TTS voices the reply back through Twilio. Redis holds per-call session state across the async pipeline.',
    architecture: 'React frontend communicates with a FastAPI API service that manages auth, organisations, projects, templates, batches, and call results in PostgreSQL. A batch scheduler publishes ready jobs to RabbitMQ. The AI voice service consumes jobs, opens a Twilio outbound call, and establishes a WebSocket media stream. Live IVR audio passes through STT → LLM decision engine → TTS, with Redis tracking call state. Final structured results are published back via RabbitMQ to the API service.',
    contributions: [
      'Designed the end-to-end event-driven architecture connecting the API service, AI voice service, and infrastructure via RabbitMQ',
      'Built the FastAPI backend covering authentication, organisations, projects, call templates, batch management, and structured result storage',
      'Implemented the real-time voice pipeline: Twilio WebSocket media stream → STT → LLM reasoning → TTS → DTMF output',
      'Developed the configurable call-template system supporting goals, conditional questions, workflow rules, and completion detection',
      'Integrated Redis for stateful per-call session management across the async microservice boundary',
    ],
    technologies: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'RabbitMQ', 'Redis', 'Twilio', 'OpenAI', 'WebSockets', 'SQLAlchemy', 'JWT'],
    color: 'from-cyan-500/10 to-sky-500/5',
    accentColor: '#06b6d4',
  },
];
