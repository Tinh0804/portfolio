// Structured data for the 3 interactive Skills Folders.
// To add real certificate images later, drop files into `public/assets/certificates/`
// and set `image: '/assets/certificates/your-cert.png'` on any certificate item.

export const SKILLS_FOLDERS = [
  {
    id: 'core-stack',
    index: '01',
    accentHex: '#38bdf8',
    droneFocus: [-0.85, -0.45],
    badgeClass: 'text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-500/10 border-sky-200 dark:border-sky-500/25',
    glowGradient: 'from-sky-500/20 via-cyan-400/10 to-transparent',
    borderHover: 'hover:border-sky-400/60',
    titleEn: 'Core Stack & Architecture',
    titleVi: 'Ngôn ngữ & Kiến trúc Cốt lõi',
    subtitleEn: 'Languages, Enterprise Frameworks & UI',
    subtitleVi: 'Ngôn ngữ chủ lực, Frameworks & Giao diện',
    countLabelEn: '7 Technologies',
    countLabelVi: '7 Công nghệ',
    previews: [
      {
        label: 'Java',
        sub: 'Core · 3+ yrs',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
      },
      {
        label: 'Spring Boot',
        sub: 'Microservices',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg',
      },
      {
        label: 'ReactJS',
        sub: 'Dynamic SPAs',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
      },
      {
        label: '.NET Core',
        sub: 'High Perf API',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg',
      },
    ],
    skills: [
      {
        name: 'Java',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
        role: 'Core Language',
        experience: '3+ Years',
        badge: 'Core Expertise',
        color: '#f89820',
        useCaseEn:
          'High-performance distributed microservices, multi-threaded task orchestration, and domain-driven design.',
        useCaseVi:
          'Microservices phân tán hiệu năng cao, điều phối tác vụ đa luồng và thiết kế theo domain.',
      },
      {
        name: 'Spring Boot / Security / Data',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg',
        role: 'Backend Framework',
        experience: 'Production Core',
        badge: 'Core Stack',
        color: '#6db33f',
        useCaseEn:
          'Robust REST microservices, JWT authentication, Spring Security filters, and Spring Data JPA repositories.',
        useCaseVi:
          'Microservices RESTful, phân quyền bảo mật JWT qua Spring Security và quản trị dữ liệu với Spring Data JPA.',
      },
      {
        name: 'C#',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg',
        role: 'Backend Language',
        experience: 'Enterprise Systems',
        badge: 'Proficient',
        color: '#68217a',
        useCaseEn:
          'Clean Architecture REST APIs, Entity Framework Core query tuning, and enterprise service integrations.',
        useCaseVi:
          'REST APIs theo Clean Architecture, tối ưu truy vấn Entity Framework và tích hợp dịch vụ doanh nghiệp.',
      },
      {
        name: '.NET Core',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg',
        role: 'Backend Framework',
        experience: 'High Performance',
        badge: 'Advanced',
        color: '#512bd4',
        useCaseEn:
          'High-throughput API endpoints, SignalR real-time websocket connections, and cross-platform backend services.',
        useCaseVi:
          'API tốc độ cao, tích hợp kết nối thời gian thực SignalR và các dịch vụ backend đa nền tảng.',
      },
      {
        name: 'Python',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
        role: 'Scripting & Automation',
        experience: 'Automation & Data',
        badge: 'Intermediate',
        color: '#3776ab',
        useCaseEn:
          'Automated ETL pipelines, data processing scripts, and AI/LLM model API integration.',
        useCaseVi:
          'Pipeline xử lý dữ liệu ETL, kịch bản tự động hóa và tích hợp API các mô hình AI/LLM.',
      },
      {
        name: 'ReactJS',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
        role: 'Frontend Framework',
        experience: 'Dynamic SPAs',
        badge: 'Proficient',
        color: '#38bdf8',
        useCaseEn:
          'Reactive component architecture, custom hook abstractions, dynamic state management, and responsive UX.',
        useCaseVi:
          'Kiến trúc component phản ứng, trừu tượng hóa custom hook, quản lý state và trải nghiệm người dùng mượt mà.',
      },
      {
        name: 'NestJS',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg',
        role: 'Node.js Framework',
        experience: 'Modular APIs',
        badge: 'Proficient',
        color: '#ea2845',
        useCaseEn:
          'Modular TypeScript backend services, dependency-injected REST & WebSocket gateways.',
        useCaseVi:
          'Xây dựng dịch vụ TypeScript module hóa theo chuẩn Dependency Injection và WebSocket gateway.',
      },
    ],
  },
  {
    id: 'data-cloud',
    index: '02',
    accentHex: '#10b981',
    droneFocus: [-0.4, -0.5],
    badgeClass:
      'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/25',
    glowGradient: 'from-emerald-500/20 via-teal-400/10 to-transparent',
    borderHover: 'hover:border-emerald-400/60',
    titleEn: 'Data, Cloud & DevOps',
    titleVi: 'Dữ liệu, Cloud & DevOps',
    subtitleEn: 'Databases, Caching, Containers & CI/CD',
    subtitleVi: 'Cơ sở dữ liệu, Redis, Docker, AWS & CI/CD',
    countLabelEn: '8 Technologies',
    countLabelVi: '8 Công nghệ',
    previews: [
      {
        label: 'PostgreSQL',
        sub: 'Primary RDBMS',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
      },
      {
        label: 'Redis',
        sub: 'Geo & Pub/Sub',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg',
      },
      {
        label: 'Docker',
        sub: 'Containers',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
      },
      {
        label: 'AWS',
        sub: 'Cloud Infra',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
      },
    ],
    skills: [
      {
        name: 'PostgreSQL',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
        role: 'Primary RDBMS',
        experience: 'Production Core',
        badge: 'Production',
        color: '#336791',
        useCaseEn:
          'High-concurrency data persistence, complex JSONB queries, connection pooling, and B-Tree indexing.',
        useCaseVi:
          'Lưu trữ dữ liệu chịu tải cao, truy vấn JSONB, cấu hình connection pool và tối ưu chỉ mục B-Tree.',
      },
      {
        name: 'Redis',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg',
        role: 'In-Memory Store',
        experience: 'Cache & Pub/Sub',
        badge: 'High Impact',
        color: '#dc382d',
        useCaseEn:
          'Real-time auction cache, Pub/Sub messaging queues, and geospatial driver-passenger matching (Redis Geo).',
        useCaseVi:
          'Caching phiên đấu giá trực tiếp, hàng đợi Pub/Sub và tính toán vị trí tài xế theo tọa độ (Redis Geo).',
      },
      {
        name: 'SQL Server',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-plain.svg',
        role: 'Relational DB',
        experience: 'Enterprise RDBMS',
        badge: 'Advanced',
        color: '#cc292b',
        useCaseEn:
          'Complex stored procedures, execution plan analysis, index tuning, and ACID transaction safety.',
        useCaseVi:
          'Stored procedures phức tạp, phân tích execution plan, đánh index và bảo đảm toàn vẹn giao dịch ACID.',
      },
      {
        name: 'MongoDB',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg',
        role: 'NoSQL Database',
        experience: 'Document Store',
        badge: 'Proficient',
        color: '#47a248',
        useCaseEn:
          'Flexible document store for product catalogs and high-throughput read/write in microservices.',
        useCaseVi:
          'Lưu trữ tài liệu linh hoạt cho danh mục sản phẩm và tốc độ đọc/ghi cao trong kiến trúc microservices.',
      },
      {
        name: 'Docker',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
        role: 'Containerization',
        experience: 'DevOps & Containers',
        badge: 'Essential',
        color: '#0db7ed',
        useCaseEn:
          'Multi-stage Dockerfiles for minimal image size, environment isolation, and multi-service Docker Compose.',
        useCaseVi:
          'Multi-stage build tối ưu kích thước image, cô lập môi trường và điều phối với Docker Compose.',
      },
      {
        name: 'AWS',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
        role: 'Cloud Platform',
        experience: 'Cloud Deployments',
        badge: 'Cloud Ready',
        color: '#ff9900',
        useCaseEn:
          'Microservices deployed to EC2, secure media asset handling with S3, VPC security groups, and IAM roles.',
        useCaseVi:
          'Triển khai microservices lên EC2, lưu trữ media với S3, cấu hình mạng VPC và phân quyền bảo mật IAM.',
      },
      {
        name: 'GitHub',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
        invertInDark: true,
        role: 'Version Control',
        experience: 'Git Workflows',
        badge: 'Daily Tool',
        color: '#8b949e',
        useCaseEn:
          'Git-flow branching strategies, pull request peer reviews, release tagging, and team collaboration.',
        useCaseVi:
          'Mô hình phân nhánh Git-flow, kiểm duyệt mã nguồn qua Pull Request và phối hợp nhóm chuyên nghiệp.',
      },
      {
        name: 'CI/CD',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg',
        role: 'Automation Pipeline',
        experience: 'DevOps Automation',
        badge: 'Automated',
        color: '#2088ff',
        useCaseEn:
          'Automated linting, test suites execution, and automated deployment pipelines with GitHub Actions.',
        useCaseVi:
          'Tự động hóa kiểm thử mã nguồn, build Docker image và deploy tự động với GitHub Actions.',
      },
    ],
  },
  {
    id: 'certificates-gallery',
    index: '03',
    accentHex: '#818cf8',
    droneFocus: [0.05, -0.45],
    badgeClass:
      'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200 dark:border-indigo-500/25',
    glowGradient: 'from-indigo-500/20 via-violet-400/10 to-transparent',
    borderHover: 'hover:border-indigo-400/60',
    titleEn: 'Certificates',
    titleVi: 'Chứng chỉ',
    subtitleEn: 'TOEIC 725 · Oracle · DevOps',
    subtitleVi: 'TOEIC 725 · Oracle · DevOps',
    countLabelEn: '3 Certificates',
    countLabelVi: '3 Chứng chỉ',
    previews: [
      {
        label: 'TOEIC 725',
        sub: 'ETS Certified',
        iconClass: 'fa-solid fa-language text-sky-500',
      },
      {
        label: 'Oracle Assoc.',
        sub: 'Foundations',
        iconClass: 'fa-solid fa-database text-rose-500',
      },
      {
        label: 'DevOps',
        sub: 'CI/CD & Cloud',
        iconClass: 'fa-solid fa-gears text-emerald-500',
      },
      {
        label: 'Full CV',
        sub: 'PDF Document',
        iconClass: 'fa-regular fa-file-pdf text-indigo-500',
      },
    ],
    certificates: [
      {
        id: 'toeic-725',
        code: '725',
        codeLabel: 'TOEIC SCORE',
        accent: '#0284c7',
        titleEn: 'TOEIC Listening & Reading — 725',
        titleVi: 'Chứng chỉ Tiếng Anh TOEIC 725',
        issuer: 'ETS · Educational Testing Service',
        year: 'Verified',
        category: 'Language Proficiency',
        descEn:
          'Strong technical reading comprehension and professional workplace communication in English documentation, code reviews, and international collaboration.',
        descVi:
          'Khả năng đọc hiểu tài liệu kỹ thuật tiếng Anh chuyên sâu và giao tiếp làm việc hiệu quả trong môi trường phát triển phần mềm.',
        // Drop your certificate scan into `public/assets/certificates/toeic-725.jpg` and set `image: '/assets/certificates/toeic-725.jpg'`
        image: null,
      },
      {
        id: 'oracle-foundations',
        code: 'OCI',
        codeLabel: 'ORACLE',
        accent: '#e11d48',
        titleEn: 'Oracle Foundations Associate',
        titleVi: 'Chứng chỉ Oracle Foundations Associate',
        issuer: 'Oracle University',
        year: 'Certified',
        category: 'Cloud & Database Foundations',
        descEn:
          'Foundational mastery of Oracle Cloud Infrastructure core services, identity & access management, networking, compute, storage, and database architecture.',
        descVi:
          'Nắm vững kiến thức nền tảng về hạ tầng Oracle Cloud, quản trị định danh & phân quyền (IAM), mạng, lưu trữ và kiến trúc cơ sở dữ liệu.',
        // Drop your certificate scan into `public/assets/certificates/oracle-foundations.jpg` and set `image: '/assets/certificates/oracle-foundations.jpg'`
        image: null,
      },
      {
        id: 'devops-cert',
        code: 'OPS',
        codeLabel: 'DEVOPS',
        accent: '#059669',
        titleEn: 'DevOps Engineering Certificate',
        titleVi: 'Chứng chỉ DevOps',
        issuer: 'DevOps & Cloud Operations',
        year: 'Certified',
        category: 'Containers · CI/CD · Automation',
        descEn:
          'Hands-on proficiency with Docker containerization, automated CI/CD release pipelines, Linux server administration, Nginx reverse proxy, and cloud deployment workflows.',
        descVi:
          'Thành thạo quy trình đóng gói Docker, xây dựng pipeline CI/CD tự động, vận hành Linux/Nginx và triển khai ứng dụng lên hạ tầng Cloud.',
        // Drop your certificate scan into `public/assets/certificates/devops.jpg` and set `image: '/assets/certificates/devops.jpg'`
        image: null,
      },
    ],
  },
];
