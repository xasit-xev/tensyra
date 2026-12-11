export const NAV_ITEMS = [
    { label: 'Services', type: 'dropdown', menuKey: 'services' },
    { label: 'Work', type: 'link', href: '/work' },
    { label: 'Industries', type: 'link', href: '/industries' },
    { label: 'Company', type: 'dropdown', menuKey: 'company' },
    { label: 'Research', type: 'link', href: '/insights' },
];

export const MOBILE_LINKS = [
    { label: 'Work', href: '/work' },
    { label: 'Industries', href: '/industries' },
    { label: 'Research', href: '/insights' },
    { label: 'About Us', href: '/about' },
    { label: 'Engagements', href: '/pricing' },
    { label: 'Contact', href: '/contact' },
];

export const HEADER_ACTIONS = {
    portal: {
        label: 'Client Portal',
        href: '/client-portal',
    },
    cta: {
        label: 'Get an AI Audit',
        href: '/free-audit',
    },
};

export const AUDIT_BANNER = {
    text: 'Free AI architecture review: we audit your models, data pipelines and infra and deliver a 90-day roadmap.',
    ctaText: 'Book my free review',
    href: '/free-audit',
};

export const SERVICE_CATEGORIES = [
    {
        key: 'ai-ml',
        label: 'AI & ML Engineering',
        countLabel: '6 capabilities',
        heading: 'AI & ML Engineering',
        description:
            'Production-grade machine learning, deep learning and custom foundation models.',
        metricValue: '99.4%',
        metricLabel: 'avg. model uptime in production*',
        ctaText: 'Book an ML architecture review',
        icon: 'brain',
        services: [
            {
                title: 'Machine Learning (MLE)',
                description:
                    'End-to-end predictive models, feature pipelines and low-latency inference APIs',
                href: '/services/machine-learning',
                icon: 'brain',
            },
            {
                title: 'Deep Learning (DLE)',
                description:
                    'Custom neural architectures for vision, audio, multimodal and time-series data',
                href: '/services/deep-learning',
                icon: 'network',
            },
            {
                title: 'LLM & Generative AI',
                description:
                    'Fine-tuned foundation models, RAG pipelines and deterministic eval harnesses',
                href: '/services/generative-ai',
                icon: 'sparkles',
            },
            {
                title: 'AI Agents & Copilots',
                description:
                    'Autonomous multi-step, tool-using agents built for enterprise workflows',
                href: '/services/ai-agents',
                icon: 'bot',
            },
            {
                title: 'Computer Vision',
                description:
                    'Real-time object detection, OCR and automated visual inspection systems',
                href: '/services/computer-vision',
                icon: 'eye',
            },
            {
                title: 'NLP & Speech AI',
                description:
                    'Semantic retrieval, document intelligence and real-time ASR pipelines',
                href: '/services/nlp-speech',
                icon: 'audioLines',
            },
        ],
    },
    {
        key: 'data-mlops',
        label: 'Data & MLOps',
        countLabel: '6 capabilities',
        heading: 'Data & MLOps',
        description:
            'Resilient data foundations, automated training pipelines and zero-downtime serving.',
        metricValue: '10×',
        metricLabel: 'faster model iteration & release*',
        ctaText: 'Get an MLOps readiness audit',
        icon: 'database',
        services: [
            {
                title: 'MLOps & LLMOps',
                description:
                    'Model CI/CD, automated retraining, drift monitoring and versioned registries',
                href: '/services/mlops',
                icon: 'gitBranch',
            },
            {
                title: 'Data Science & Research',
                description:
                    'Causal inference, demand forecasting, experimentation and statistical modeling',
                href: '/services/data-science',
                icon: 'barChart3',
            },
            {
                title: 'Data Engineering',
                description:
                    'Scalable lakehouses, streaming ETL and high-throughput ingestion pipelines',
                href: '/services/data-engineering',
                icon: 'database',
            },
            {
                title: 'Model Optimization',
                description:
                    'Quantization, TensorRT acceleration, distillation and vLLM serving',
                href: '/services/model-optimization',
                icon: 'gauge',
            },
            {
                title: 'Evals & Guardrails',
                description:
                    'Hallucination benchmarks, red-teaming and automated safety verification',
                href: '/services/evals-guardrails',
                icon: 'clipboardCheck',
            },
            {
                title: 'Vector & Feature Stores',
                description:
                    'Low-latency hybrid retrieval on pgvector, Qdrant, Pinecone and Feast',
                href: '/services/vector-stores',
                icon: 'layers',
            },
        ],
    },
    {
        key: 'cloud-systems',
        label: 'Cloud & AI Systems',
        countLabel: '6 capabilities',
        heading: 'Cloud & AI Systems',
        description:
            'Full-stack AI software engineering, scalable GPU infra and enterprise integration.',
        metricValue: '<40ms',
        metricLabel: 'p95 inference & API latency*',
        ctaText: 'Schedule a systems audit',
        icon: 'cloud',
        services: [
            {
                title: 'AI Product Engineering',
                description:
                    'Full-stack Next.js, Python, FastAPI and streaming AI web applications',
                href: '/services/ai-product-engineering',
                icon: 'code2',
            },
            {
                title: 'GPU & Cloud Infra',
                description:
                    'Multi-cloud Kubernetes, GPU cluster orchestration and inference autoscaling',
                href: '/services/gpu-infrastructure',
                icon: 'cloud',
            },
            {
                title: 'Enterprise Integration',
                description:
                    'Secure connectors across ERP, CRM, Slack and internal knowledge bases',
                href: '/services/enterprise-integration',
                icon: 'plug',
            },
            {
                title: 'Edge & Embedded AI',
                description:
                    'On-device inference for mobile, IoT and latency-critical hardware',
                href: '/services/edge-ai',
                icon: 'cpu',
            },
            {
                title: 'AI Security & Governance',
                description:
                    'Private VPC deployments, PII redaction, RBAC and SOC 2 compliance',
                href: '/services/ai-security',
                icon: 'shieldCheck',
            },
            {
                title: 'Dedicated AI Pods',
                description:
                    'Embedded MLEs, DLEs, MLOps and Data Scientists on your roadmap',
                href: '/services/dedicated-pods',
                icon: 'users',
            },
        ],
    },
];

export const COMPANY_LINKS = [
    {
        title: 'About Us',
        description: 'Our AI labs, engineers and leadership',
        href: '/about',
        icon: 'infoCircle',
    },
    {
        title: 'Case Studies',
        description: 'Production AI systems and benchmarks',
        href: '/work',
        icon: 'trophy',
    },
    {
        title: 'Industries',
        description: 'FinTech, healthcare, SaaS, logistics...',
        href: '/industries',
        icon: 'building2',
    },
    {
        title: 'How We Build',
        description: 'From discovery & evals to production',
        href: '/how-we-work',
        icon: 'refreshCw',
    },
    {
        title: 'Engagements',
        description: 'Dedicated AI pods, sprints and retainers',
        href: '/pricing',
        icon: 'briefcase',
    },
    {
        title: 'Research & Blog',
        description: 'Deep dives on MLE, DLE and MLOps',
        href: '/insights',
        icon: 'bookOpen',
    },
    {
        title: 'Contact Us',
        description: 'Talk with a principal AI engineer',
        href: '/contact',
        icon: 'headphones',
    },
    {
        title: 'AI Advisory',
        description: 'Technical due diligence & partnerships',
        href: '/partners',
        icon: 'compass',
    },
    {
        title: 'Client Support',
        description: '24/7 SLA support and model ops',
        href: '/support',
        icon: 'helpCircle',
    },
];

export const OFFICES = [
    {
        country: 'United States',
        shortName: 'USA',
        details: 'New York, United States · EST (UTC-5) · North America',
        href: '/offices/united-states',
        flag: 'us',
    },
    {
        country: 'Dubai, UAE',
        shortName: 'Dubai',
        details: 'Dubai, United Arab Emirates · GST (UTC+4) · UAE & GCC',
        href: '/offices/dubai',
        flag: 'uae',
    },
    {
        country: 'Pakistan',
        shortName: 'Pakistan',
        details: 'Lahore & Islamabad · PKT (UTC+5) · South Asia & Global Delivery',
        href: '/offices/pakistan',
        flag: 'pakistan',
    },
];