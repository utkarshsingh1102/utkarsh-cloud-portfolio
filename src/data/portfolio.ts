export const personalInfo = {
  name: "Utkarsh Singh",
  title: "Cloud & Full-Stack Engineer",
  tagline: "Building scalable systems at cloud-native speed",
  location: "India",
  email: "utkarsh@example.com",
  github: "github.com/utkarshsingh",
  linkedin: "linkedin.com/in/utkarshsingh",
  website: "utkarsh.cloud",
  bio: "Passionate cloud engineer with expertise in AWS, full-stack development, and DevOps. I architect scalable, resilient systems and love turning complex problems into elegant solutions.",
};

export const projects = [
  {
    id: "i-0a1b2c3d4e5f",
    name: "ReconciliationPlatform",
    techStack: "Next.js · FastAPI · PostgreSQL · AWS",
    status: "running",
    region: "ap-south-1",
    type: "t3.large",
    launchTime: "2024-11-15",
    description: "Enterprise-grade financial reconciliation platform that automates the matching of transactions across multiple data sources. Built with real-time processing capabilities handling 100k+ records daily.",
    features: [
      "Real-time transaction matching engine",
      "Multi-source data ingestion pipeline",
      "Automated exception handling & escalation",
      "Role-based access control with audit trails",
      "Customizable reconciliation rules engine",
    ],
    github: "github.com/utkarshsingh/reconciliation-platform",
    liveUrl: "reconciliation.utkarsh.cloud",
    tags: ["FinTech", "Enterprise", "Automation"],
    metrics: { uptime: "99.9%", requests: "2.4M/month", latency: "~45ms" },
  },
  {
    id: "i-1b2c3d4e5f6a",
    name: "PostPilot-AI",
    techStack: "React · Python · OpenAI · AWS Lambda",
    status: "running",
    region: "us-east-1",
    type: "t3.medium",
    launchTime: "2024-09-20",
    description: "AI-powered social media content generation platform. Users describe their brand, audience, and goals — PostPilot generates optimized posts for LinkedIn, Twitter, and Instagram with built-in scheduling.",
    features: [
      "GPT-4 powered content generation",
      "Multi-platform post optimization",
      "Brand voice calibration",
      "Content calendar & scheduler",
      "Analytics dashboard",
    ],
    github: "github.com/utkarshsingh/postpilot-ai",
    liveUrl: "postpilot.utkarsh.cloud",
    tags: ["AI/ML", "SaaS", "Content"],
    metrics: { users: "500+", postsGenerated: "12k+", avgRating: "4.8/5" },
  },
  {
    id: "i-2c3d4e5f6a7b",
    name: "CloudMonitor-Dashboard",
    techStack: "Next.js · AWS CloudWatch · Terraform",
    status: "running",
    region: "eu-west-1",
    type: "t3.small",
    launchTime: "2024-07-10",
    description: "Centralized cloud infrastructure monitoring dashboard. Aggregates metrics from multiple AWS accounts with intelligent alerting, cost optimization recommendations, and compliance reporting.",
    features: [
      "Multi-account AWS monitoring",
      "Custom alerting rules",
      "Cost optimization insights",
      "Infrastructure as Code with Terraform",
      "Compliance & security reporting",
    ],
    github: "github.com/utkarshsingh/cloud-monitor",
    liveUrl: "monitor.utkarsh.cloud",
    tags: ["DevOps", "Monitoring", "AWS"],
    metrics: { accounts: "12", alerts: "200+", costSaved: "$3.2k/mo" },
  },
  {
    id: "i-3d4e5f6a7b8c",
    name: "EventHub",
    techStack: "React · Node.js · Socket.io · MongoDB",
    status: "stopped",
    region: "ap-south-1",
    type: "t3.micro",
    launchTime: "2024-05-01",
    description: "Real-time event management platform for tech communities. Handles registrations, live check-ins, speaker management, and post-event analytics. Used to manage 20+ tech events.",
    features: [
      "Real-time attendee check-in",
      "Speaker & agenda management",
      "QR code ticketing system",
      "Live Q&A with voting",
      "Post-event analytics",
    ],
    github: "github.com/utkarshsingh/eventhub",
    liveUrl: null,
    tags: ["Community", "Real-time", "Events"],
    metrics: { events: "20+", attendees: "2000+", satisfaction: "96%" },
  },
  {
    id: "i-4e5f6a7b8c9d",
    name: "DevSecOps-Pipeline",
    techStack: "GitHub Actions · AWS · Docker · Terraform",
    status: "running",
    region: "us-west-2",
    type: "t3.medium",
    launchTime: "2024-03-15",
    description: "Automated CI/CD pipeline with integrated security scanning, container vulnerability assessment, and infrastructure compliance checks. Reduces deployment time by 70% while improving security posture.",
    features: [
      "Automated SAST & DAST scanning",
      "Container image vulnerability assessment",
      "Infrastructure compliance as code",
      "Automated rollback on failure",
      "Security metrics dashboard",
    ],
    github: "github.com/utkarshsingh/devsecops-pipeline",
    liveUrl: null,
    tags: ["DevOps", "Security", "Automation"],
    metrics: { deployments: "500+", vulnerabilities: "0 critical", time: "8min avg" },
  },
  {
    id: "i-5f6a7b8c9d0e",
    name: "HealthTracker-API",
    techStack: "FastAPI · PostgreSQL · Redis · Docker",
    status: "pending",
    region: "ap-south-1",
    type: "t3.small",
    launchTime: "2025-01-20",
    description: "RESTful health data API with real-time analytics, wearable device integrations, and personalized health insights powered by ML models.",
    features: [
      "Wearable device data ingestion",
      "Real-time health analytics",
      "ML-powered health insights",
      "HIPAA-compliant data handling",
      "Webhook notifications",
    ],
    github: "github.com/utkarshsingh/health-tracker-api",
    liveUrl: null,
    tags: ["HealthTech", "API", "ML"],
    metrics: { endpoints: "45+", dataPoints: "1M+/day", accuracy: "94%" },
  },
];

export const s3Buckets = [
  {
    id: "bucket-001",
    name: "utkarsh-projects",
    label: "Projects",
    region: "ap-south-1",
    objectCount: 6,
    size: "2.4 GB",
    accessControl: "Private",
    description: "All development projects and case studies",
    icon: "💻",
    color: "aws-blue",
    files: projects.map((p) => ({
      key: `${p.name}/`,
      type: "folder",
      size: "-",
      lastModified: p.launchTime,
      description: p.description,
    })),
  },
  {
    id: "bucket-002",
    name: "utkarsh-certifications",
    label: "Certifications",
    region: "us-east-1",
    objectCount: 8,
    size: "45 MB",
    accessControl: "Public",
    description: "Professional certifications and credentials",
    icon: "🏆",
    color: "aws-orange",
    files: [
      { key: "AWS-SAA-C03.pdf", type: "pdf", size: "2.1 MB", lastModified: "2024-08-15", description: "AWS Certified Solutions Architect – Associate" },
      { key: "AWS-DVA-C02.pdf", type: "pdf", size: "1.8 MB", lastModified: "2024-10-20", description: "AWS Certified Developer – Associate" },
      { key: "GCP-ACE.pdf", type: "pdf", size: "2.0 MB", lastModified: "2024-06-10", description: "Google Cloud Associate Cloud Engineer" },
      { key: "CKA.pdf", type: "pdf", size: "1.5 MB", lastModified: "2024-11-05", description: "Certified Kubernetes Administrator" },
      { key: "Terraform-Associate.pdf", type: "pdf", size: "1.2 MB", lastModified: "2024-07-22", description: "HashiCorp Terraform Associate" },
      { key: "Docker-DCA.pdf", type: "pdf", size: "1.6 MB", lastModified: "2024-09-18", description: "Docker Certified Associate" },
      { key: "Meta-React.pdf", type: "pdf", size: "900 KB", lastModified: "2024-04-12", description: "Meta Frontend Developer – React" },
      { key: "MongoDB-Atlas.pdf", type: "pdf", size: "850 KB", lastModified: "2024-05-30", description: "MongoDB Atlas Developer Associate" },
    ],
  },
  {
    id: "bucket-003",
    name: "utkarsh-open-source",
    label: "Open Source",
    region: "eu-west-1",
    objectCount: 12,
    size: "890 MB",
    accessControl: "Public",
    description: "Open source contributions and libraries",
    icon: "🌐",
    color: "green",
    files: [
      { key: "aws-cost-optimizer/", type: "folder", size: "45 MB", lastModified: "2024-12-01", description: "CLI tool for AWS cost optimization" },
      { key: "react-aws-icons/", type: "folder", size: "12 MB", lastModified: "2024-11-15", description: "React component library for AWS service icons" },
      { key: "next-auth-lambda/", type: "folder", size: "8 MB", lastModified: "2024-10-20", description: "Next.js authentication with AWS Lambda" },
      { key: "terraform-modules/", type: "folder", size: "200 MB", lastModified: "2024-09-10", description: "Production-ready Terraform modules for AWS" },
      { key: "k8s-helm-charts/", type: "folder", size: "150 MB", lastModified: "2024-08-05", description: "Helm charts for common Kubernetes deployments" },
    ],
  },
  {
    id: "bucket-004",
    name: "utkarsh-writings",
    label: "Blog & Articles",
    region: "ap-south-1",
    objectCount: 24,
    size: "180 MB",
    accessControl: "Public",
    description: "Technical articles, tutorials, and thought pieces",
    icon: "✍️",
    color: "purple",
    files: [
      { key: "building-serverless-fintech.md", type: "md", size: "45 KB", lastModified: "2024-12-10", description: "Building Serverless FinTech: Lessons from Production" },
      { key: "k8s-cost-optimization.md", type: "md", size: "38 KB", lastModified: "2024-11-20", description: "Kubernetes Cost Optimization: A Practical Guide" },
      { key: "ai-content-pipeline.md", type: "md", size: "52 KB", lastModified: "2024-10-15", description: "Building an AI Content Pipeline with OpenAI & AWS" },
      { key: "devsecops-startups.md", type: "md", size: "42 KB", lastModified: "2024-09-05", description: "DevSecOps for Startups: Security Without Slowing Down" },
      { key: "nextjs-aws-architecture.md", type: "md", size: "60 KB", lastModified: "2024-08-22", description: "Production Next.js Architecture on AWS" },
    ],
  },
  {
    id: "bucket-005",
    name: "utkarsh-media",
    label: "Videos & Media",
    region: "ap-south-1",
    objectCount: 18,
    size: "12.4 GB",
    accessControl: "Public",
    description: "Tutorial videos, talks, and conference recordings",
    icon: "🎬",
    color: "red",
    files: [
      { key: "aws-beginners-series/", type: "folder", size: "4.2 GB", lastModified: "2024-11-30", description: "Complete AWS Beginners Tutorial Series (8 videos)" },
      { key: "devsecops-workshop-2024.mp4", type: "video", size: "2.1 GB", lastModified: "2024-10-25", description: "DevSecOps Workshop at CloudConf 2024" },
      { key: "terraform-masterclass.mp4", type: "video", size: "1.8 GB", lastModified: "2024-09-15", description: "Terraform Masterclass: From Zero to Production" },
      { key: "react-aws-fullstack.mp4", type: "video", size: "2.4 GB", lastModified: "2024-07-20", description: "Full Stack React + AWS: Complete Tutorial" },
    ],
  },
];

export const lambdaFunctions = [
  {
    id: "fn-001",
    name: "resume-pdf-generator",
    runtime: "Python 3.12",
    handler: "index.handler",
    memory: 512,
    timeout: 30,
    status: "Active",
    lastModified: "2024-12-01",
    invocations: "2.4k",
    errorRate: "0.1%",
    avgDuration: "1.2s",
    description: "Generates a dynamic PDF resume from JSON data. Triggered via API Gateway. Supports multiple themes and formats.",
    triggers: ["API Gateway", "S3"],
    code: `import boto3
import json
from reportlab.pdfgen import canvas

def handler(event, context):
    data = json.loads(event['body'])
    # Generate PDF with ReportLab
    pdf_buffer = generate_resume_pdf(data)
    # Upload to S3
    s3 = boto3.client('s3')
    s3.put_object(
        Bucket='utkarsh-resumes',
        Key=f"resume-{data['id']}.pdf",
        Body=pdf_buffer
    )
    return {'statusCode': 200, 'url': f"https://..."}`,
  },
  {
    id: "fn-002",
    name: "contact-form-processor",
    runtime: "Node.js 20.x",
    handler: "index.handler",
    memory: 256,
    timeout: 15,
    status: "Active",
    lastModified: "2024-11-15",
    invocations: "450",
    errorRate: "0%",
    avgDuration: "0.4s",
    description: "Processes contact form submissions: validates input, stores in DynamoDB, sends email via SES, and notifies via Slack webhook.",
    triggers: ["API Gateway"],
    code: `const AWS = require('aws-sdk');
const ses = new AWS.SES();
const dynamo = new AWS.DynamoDB.DocumentClient();

exports.handler = async (event) => {
  const { name, email, message } = JSON.parse(event.body);

  await dynamo.put({ TableName: 'contacts', Item: { id: Date.now(), name, email, message } }).promise();
  await ses.sendEmail({ /* email params */ }).promise();

  return { statusCode: 200, body: 'Message sent!' };
};`,
  },
  {
    id: "fn-003",
    name: "github-stats-aggregator",
    runtime: "Python 3.12",
    handler: "index.handler",
    memory: 256,
    timeout: 60,
    status: "Active",
    lastModified: "2024-10-20",
    invocations: "8.7k",
    errorRate: "0.3%",
    avgDuration: "3.1s",
    description: "Aggregates GitHub statistics (stars, forks, commits, PRs) across all repositories. Runs on schedule and caches results in ElastiCache.",
    triggers: ["EventBridge (Schedule)", "API Gateway"],
    code: `import requests
import boto3
import json

GITHUB_TOKEN = os.environ['GITHUB_TOKEN']

def handler(event, context):
    repos = fetch_github_repos(GITHUB_TOKEN)
    stats = aggregate_stats(repos)

    # Cache in ElastiCache Redis
    cache_stats(stats)

    return {'statusCode': 200, 'stats': stats}`,
  },
  {
    id: "fn-004",
    name: "visitor-analytics-tracker",
    runtime: "Node.js 20.x",
    handler: "index.handler",
    memory: 128,
    timeout: 10,
    status: "Active",
    lastModified: "2024-09-10",
    invocations: "45.2k",
    errorRate: "0%",
    avgDuration: "0.12s",
    description: "Lightweight visitor analytics: page views, session duration, referrer tracking. Privacy-first, no cookies. Stores aggregates in DynamoDB.",
    triggers: ["API Gateway"],
    code: `exports.handler = async (event) => {
  const { page, referrer, sessionId } = JSON.parse(event.body);

  await incrementPageView(page);
  await trackSession(sessionId, page);

  return { statusCode: 200 };
};`,
  },
  {
    id: "fn-005",
    name: "image-optimizer",
    runtime: "Python 3.12",
    handler: "index.handler",
    memory: 1024,
    timeout: 30,
    status: "Active",
    lastModified: "2024-08-05",
    invocations: "1.2k",
    errorRate: "0.5%",
    avgDuration: "2.8s",
    description: "Automatically optimizes and resizes images uploaded to S3. Converts to WebP, generates multiple sizes, and updates CloudFront cache.",
    triggers: ["S3 (ObjectCreated)"],
    code: `from PIL import Image
import boto3
import io

def handler(event, context):
    s3 = boto3.client('s3')
    key = event['Records'][0]['s3']['object']['key']

    # Download, optimize, re-upload
    img = download_image(s3, key)
    optimized = optimize_image(img)
    upload_variants(s3, key, optimized)`,
  },
  {
    id: "fn-006",
    name: "slack-notification-bot",
    runtime: "Node.js 20.x",
    handler: "index.handler",
    memory: 128,
    timeout: 10,
    status: "Inactive",
    lastModified: "2024-06-20",
    invocations: "890",
    errorRate: "1.2%",
    avgDuration: "0.8s",
    description: "Sends formatted Slack notifications for various events: new GitHub stars, deployment completions, error alerts, and daily activity summaries.",
    triggers: ["SNS", "EventBridge"],
    code: `const { WebClient } = require('@slack/web-api');
const slack = new WebClient(process.env.SLACK_TOKEN);

exports.handler = async (event) => {
  const message = formatMessage(event);
  await slack.chat.postMessage({
    channel: '#deployments',
    blocks: message
  });
};`,
  },
];

export const skills = {
  roles: [
    {
      id: "role-001",
      name: "CloudEngineer",
      type: "AWS Service Role",
      createdAt: "2022-03-15",
      lastUsed: "Today",
      description: "Full AWS infrastructure design, deployment, and optimization",
      trustPolicy: ["AWS Services", "EC2", "Lambda", "ECS"],
      permissions: [
        { name: "EC2FullAccess", level: "Full", category: "Compute" },
        { name: "LambdaFullAccess", level: "Full", category: "Serverless" },
        { name: "S3FullAccess", level: "Full", category: "Storage" },
        { name: "RDSFullAccess", level: "Full", category: "Database" },
        { name: "CloudFormationFullAccess", level: "Full", category: "IaC" },
        { name: "TerraformProficiency", level: "Advanced", category: "IaC" },
        { name: "KubernetesAdmin", level: "Advanced", category: "Orchestration" },
        { name: "DockerExpert", level: "Expert", category: "Containers" },
      ],
    },
    {
      id: "role-002",
      name: "FullStackDeveloper",
      type: "Developer Role",
      createdAt: "2021-06-10",
      lastUsed: "Today",
      description: "End-to-end web application development across frontend, backend, and database layers",
      trustPolicy: ["Frontend", "Backend", "Database"],
      permissions: [
        { name: "React:Expert", level: "Expert", category: "Frontend" },
        { name: "NextJS:Expert", level: "Expert", category: "Frontend" },
        { name: "TypeScript:Advanced", level: "Advanced", category: "Language" },
        { name: "Python:Advanced", level: "Advanced", category: "Language" },
        { name: "NodeJS:Advanced", level: "Advanced", category: "Backend" },
        { name: "FastAPI:Advanced", level: "Advanced", category: "Backend" },
        { name: "PostgreSQL:Advanced", level: "Advanced", category: "Database" },
        { name: "MongoDB:Intermediate", level: "Intermediate", category: "Database" },
        { name: "Redis:Intermediate", level: "Intermediate", category: "Cache" },
        { name: "TailwindCSS:Expert", level: "Expert", category: "Frontend" },
      ],
    },
    {
      id: "role-003",
      name: "DevOpsEngineer",
      type: "Operations Role",
      createdAt: "2022-09-01",
      lastUsed: "Yesterday",
      description: "CI/CD pipelines, infrastructure automation, monitoring, and security",
      trustPolicy: ["CI/CD", "Security", "Monitoring"],
      permissions: [
        { name: "GithubActions:Expert", level: "Expert", category: "CI/CD" },
        { name: "Terraform:Advanced", level: "Advanced", category: "IaC" },
        { name: "Ansible:Intermediate", level: "Intermediate", category: "Config Mgmt" },
        { name: "Prometheus:Advanced", level: "Advanced", category: "Monitoring" },
        { name: "Grafana:Advanced", level: "Advanced", category: "Monitoring" },
        { name: "SecurityScanning:Advanced", level: "Advanced", category: "Security" },
        { name: "LinuxAdmin:Advanced", level: "Advanced", category: "Systems" },
      ],
    },
    {
      id: "role-004",
      name: "AIMLEngineer",
      type: "Specialist Role",
      createdAt: "2023-04-20",
      lastUsed: "3 days ago",
      description: "Machine learning model development, LLM integration, and AI-powered feature development",
      trustPolicy: ["ML Services", "OpenAI", "HuggingFace"],
      permissions: [
        { name: "OpenAI:Advanced", level: "Advanced", category: "LLMs" },
        { name: "LangChain:Intermediate", level: "Intermediate", category: "Frameworks" },
        { name: "PyTorch:Intermediate", level: "Intermediate", category: "ML" },
        { name: "SageMaker:Intermediate", level: "Intermediate", category: "AWS ML" },
        { name: "Bedrock:Intermediate", level: "Intermediate", category: "AWS ML" },
        { name: "VectorDBs:Intermediate", level: "Intermediate", category: "Storage" },
        { name: "PromptEngineering:Advanced", level: "Advanced", category: "LLMs" },
      ],
    },
    {
      id: "role-005",
      name: "CommunityBuilder",
      type: "Community Role",
      createdAt: "2023-01-10",
      lastUsed: "1 week ago",
      description: "Tech community leadership, event organization, content creation, and mentorship",
      trustPolicy: ["Community", "Education"],
      permissions: [
        { name: "EventOrganizing:Expert", level: "Expert", category: "Community" },
        { name: "PublicSpeaking:Advanced", level: "Advanced", category: "Community" },
        { name: "TechnicalWriting:Advanced", level: "Advanced", category: "Content" },
        { name: "VideoEditing:Advanced", level: "Advanced", category: "Content" },
        { name: "Mentorship:Advanced", level: "Advanced", category: "Education" },
      ],
    },
  ],
  groups: [
    { name: "Compute", skills: ["EC2", "Lambda", "ECS", "EKS", "Fargate", "Docker", "Kubernetes"] },
    { name: "Storage & DB", skills: ["S3", "RDS", "DynamoDB", "PostgreSQL", "MongoDB", "Redis", "ElastiCache"] },
    { name: "Frontend", skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux"] },
    { name: "Backend", skills: ["Node.js", "FastAPI", "Python", "REST APIs", "GraphQL", "WebSockets"] },
    { name: "DevOps", skills: ["Terraform", "GitHub Actions", "CI/CD", "Ansible", "Prometheus", "Grafana"] },
    { name: "AI/ML", skills: ["OpenAI API", "LangChain", "PyTorch", "SageMaker", "Bedrock", "Prompt Engineering"] },
  ],
};

export const cloudwatchMetrics = {
  projectsCompleted: [
    { month: "Jan", value: 1 }, { month: "Feb", value: 2 }, { month: "Mar", value: 1 },
    { month: "Apr", value: 3 }, { month: "May", value: 2 }, { month: "Jun", value: 4 },
    { month: "Jul", value: 2 }, { month: "Aug", value: 3 }, { month: "Sep", value: 5 },
    { month: "Oct", value: 3 }, { month: "Nov", value: 4 }, { month: "Dec", value: 6 },
  ],
  certifications: [
    { name: "AWS SAA", date: "Aug 2024", score: 890 },
    { name: "AWS DVA", date: "Oct 2024", score: 875 },
    { name: "GCP ACE", date: "Jun 2024", score: 820 },
    { name: "CKA", date: "Nov 2024", score: 92 },
    { name: "Terraform", date: "Jul 2024", score: 880 },
    { name: "Docker DCA", date: "Sep 2024", score: 845 },
    { name: "Meta React", date: "Apr 2024", score: 94 },
    { name: "MongoDB", date: "May 2024", score: 86 },
  ],
  eventsOrganized: [
    { month: "Jan", events: 0 }, { month: "Feb", events: 1 }, { month: "Mar", events: 2 },
    { month: "Apr", events: 1 }, { month: "May", events: 3 }, { month: "Jun", events: 2 },
    { month: "Jul", events: 1 }, { month: "Aug", events: 4 }, { month: "Sep", events: 3 },
    { month: "Oct", events: 2 }, { month: "Nov", events: 5 }, { month: "Dec", events: 3 },
  ],
  skillsDistribution: [
    { name: "Cloud/AWS", value: 35 },
    { name: "Frontend", value: 25 },
    { name: "Backend", value: 20 },
    { name: "DevOps", value: 15 },
    { name: "AI/ML", value: 5 },
  ],
  githubActivity: [
    { month: "Jan", commits: 45 }, { month: "Feb", commits: 62 }, { month: "Mar", commits: 38 },
    { month: "Apr", commits: 80 }, { month: "May", commits: 95 }, { month: "Jun", commits: 72 },
    { month: "Jul", commits: 110 }, { month: "Aug", commits: 88 }, { month: "Sep", commits: 125 },
    { month: "Oct", commits: 98 }, { month: "Nov", commits: 140 }, { month: "Dec", commits: 115 },
  ],
  stats: {
    totalProjects: 6,
    certifications: 8,
    eventsOrganized: 27,
    videosEdited: 34,
    githubStars: 420,
    openSourceContributions: 85,
    articlesPublished: 24,
    mentees: 30,
  },
};

export const vpcArchitectures = [
  {
    id: "vpc-001",
    name: "ReconciliationPlatform-VPC",
    cidr: "10.0.0.0/16",
    region: "ap-south-1",
    description: "Production VPC for the Reconciliation Platform with multi-AZ deployment",
    components: [
      { id: "igw", type: "igw", label: "Internet Gateway", x: 370, y: 20 },
      { id: "alb", type: "alb", label: "Application Load Balancer", x: 320, y: 100 },
      { id: "web1", type: "ec2", label: "Next.js (AZ-1a)", x: 150, y: 220 },
      { id: "web2", type: "ec2", label: "Next.js (AZ-1b)", x: 490, y: 220 },
      { id: "api1", type: "ec2", label: "FastAPI (AZ-1a)", x: 150, y: 340 },
      { id: "api2", type: "ec2", label: "FastAPI (AZ-1b)", x: 490, y: 340 },
      { id: "rds", type: "rds", label: "RDS PostgreSQL", x: 250, y: 460 },
      { id: "redis", type: "elasticache", label: "ElastiCache Redis", x: 450, y: 460 },
      { id: "s3", type: "s3", label: "S3 Bucket", x: 680, y: 340 },
      { id: "lambda", type: "lambda", label: "Lambda Functions", x: 680, y: 220 },
    ],
    connections: [
      { from: "igw", to: "alb" },
      { from: "alb", to: "web1" },
      { from: "alb", to: "web2" },
      { from: "web1", to: "api1" },
      { from: "web2", to: "api2" },
      { from: "api1", to: "rds" },
      { from: "api2", to: "rds" },
      { from: "api1", to: "redis" },
      { from: "api2", to: "redis" },
      { from: "lambda", to: "s3" },
      { from: "lambda", to: "rds" },
    ],
    subnets: [
      { name: "Public Subnet", cidr: "10.0.1.0/24", type: "public", az: "ap-south-1a" },
      { name: "Public Subnet", cidr: "10.0.2.0/24", type: "public", az: "ap-south-1b" },
      { name: "Private Subnet", cidr: "10.0.3.0/24", type: "private", az: "ap-south-1a" },
      { name: "Private Subnet", cidr: "10.0.4.0/24", type: "private", az: "ap-south-1b" },
      { name: "DB Subnet", cidr: "10.0.5.0/24", type: "private", az: "ap-south-1a" },
      { name: "DB Subnet", cidr: "10.0.6.0/24", type: "private", az: "ap-south-1b" },
    ],
  },
  {
    id: "vpc-002",
    name: "PostPilot-AI-VPC",
    cidr: "10.1.0.0/16",
    region: "us-east-1",
    description: "Serverless-first VPC for PostPilot AI with API Gateway and Lambda",
    components: [
      { id: "igw", type: "igw", label: "Internet Gateway", x: 370, y: 20 },
      { id: "apigw", type: "apigw", label: "API Gateway", x: 320, y: 110 },
      { id: "cf", type: "cloudfront", label: "CloudFront CDN", x: 560, y: 110 },
      { id: "lambda1", type: "lambda", label: "Content Generator", x: 150, y: 240 },
      { id: "lambda2", type: "lambda", label: "Scheduler", x: 370, y: 240 },
      { id: "lambda3", type: "lambda", label: "Analytics", x: 590, y: 240 },
      { id: "dynamo", type: "dynamodb", label: "DynamoDB", x: 200, y: 380 },
      { id: "s3", type: "s3", label: "S3 (Assets)", x: 540, y: 380 },
      { id: "sqs", type: "sqs", label: "SQS Queue", x: 370, y: 380 },
    ],
    connections: [
      { from: "igw", to: "apigw" },
      { from: "igw", to: "cf" },
      { from: "apigw", to: "lambda1" },
      { from: "apigw", to: "lambda2" },
      { from: "apigw", to: "lambda3" },
      { from: "lambda1", to: "dynamo" },
      { from: "lambda2", to: "sqs" },
      { from: "lambda3", to: "s3" },
      { from: "cf", to: "s3" },
    ],
    subnets: [
      { name: "Lambda Subnet", cidr: "10.1.1.0/24", type: "private", az: "us-east-1a" },
      { name: "DB Subnet", cidr: "10.1.2.0/24", type: "private", az: "us-east-1b" },
    ],
  },
];
