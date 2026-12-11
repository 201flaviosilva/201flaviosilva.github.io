// Bilingual CV content, grouped by page section.
// Keep the "en" and "pt" blocks with the same keys, in the same order.
const translations = {
  en: {
    lang: "en",
    nav: {
      switchLabel: "Português",
      openModal: "Open links and downloads",
      closeModal: "Close",
    },
    modal: {
      linksHeading: "🌐 Professional connections",
      playGame: "🎮 Let's play a game",
      downloadHeading: "📄 Download Curriculum Vitae",
    },
    stickerAlt: "Flávio Silva sticker",
    profile: {
      heading: "Profile",
      about:
        "Front-End Developer with over 7 years of professional experience developing web applications, e-commerce platforms, analytical dashboards and real-time interactive experiences. Strong expertise in React, JavaScript and TypeScript, with a focus on architecture, usability, performance and code quality. Experienced in Agile teams, collaborating with Product Owners, designers, QA and back-end developers, contributing to requirements analysis and solution definition. Experienced in training and mentoring aspiring developers, with an interest in continuous learning, exploring new technologies and process improvement.",
    },
    contacts: {
      heading: "Contacts",
    },
    skills: {
      heading: "Skills",
      languages: ["Portuguese", "English", "Spanish"],
    },
    work: {
      heading: "Professional Experience",
      itSector: {
        period: "2024–Present",
        items: [
          "Develop and maintain an internal web application for Millennium BCP using React, TypeScript, Zustand and a Micro Front-End architecture.",
          "Develop reusable, responsive interfaces from Figma designs and integrate front-end features with REST APIs.",
          "Collaborate closely with Product Owners, Scrum Master, back-end developers, designers and the client to clarify requirements and assess technical feasibility.",
          "Use Azure DevOps for version control, work tracking and delivery monitoring within a Scrum team.",
          "Participate in backlog refinement and sprint planning, identifying technical impacts and clarifying implementation details.",
        ],
      },
      minderaSchool: {
        role: "Web Development Trainer",
        items: [
          "Taught Java, HTML, CSS/SCSS, JavaScript, TypeScript, React, Redux, Git/GitHub and Figma.",
          "Designed practical exercises and realistic projects, supporting students through development and debugging.",
          "Mentored students and acted as Product Owner for an internal student-team project, defining objectives and requirements.",
          "Followed individual student progress and encouraged technical problem-solving and teamwork.",
        ],
      },
      ngg: {
        items: [
          "Developed and maintained 6 fashion e-commerce websites in a shared monorepo (Alanui, Ambush, Heron Preston, Marcelo Burlon, Palm Angels and Off-White).",
          "Implemented React features and reusable UI components, balancing usability, performance and maintainability.",
          "Investigated technical issues and contributed to testing and code review using Jest, Storybook and GitLab.",
          "Worked with Product Owners, QA and clients to refine requirements and deliver changes in an Agile/Kanban workflow.",
          "Support continuous delivery across six storefronts, coordinating requirements and validation with QA and Product Owners.",
        ],
      },
      vrai: {
        items: [
          "Built dashboards and reusable React/TypeScript components for data visualisation and business workflows.",
          "Integrated APIs and collaborated with designers to turn Figma specifications into functional interfaces.",
          "Participated in Scrum ceremonies, peer reviews and cross-functional technical discussions.",
          "Use Redux for state management and Recharts for data visualisation in dashboard interfaces.",
        ],
      },
      gaming: {
        items: [
          "Built browser-based real-time casino games using JavaScript, Phaser, PIXI and WebSocket communication.",
          "Developed an internal visual editor for a game engine, alongside interactive browser-based games.",
          "Collaborated with designers, back-end developers and Product Owners on planning, estimates and releases.",
          "Implemented real-time synchronisation with server-side services using WebSockets.",
        ],
      },
      pcRecover: {
        role: "IT Technician",
        period: "2019",
        items: [
          "Configured and maintained computer equipment to support reliable operation.",
          "Diagnosed and repaired computers, installed operating systems and configured equipment.",
          "Supported customers in resolving technical problems.",
        ],
      },
      hospital: {
        role: "Software Development Intern",
        description: "Developed software in Java and consumed an internal API, supporting the development of IT solutions.",
      },
    },
    volunteering: {
      heading: "Volunteering",
      jacCoordinator: {
        role: "Volunteer Coordinator",
        period: "2026–Present",
        items: [
          "Coordinate volunteers and organise activities for home rehabilitation projects.",
          "Plan tasks, assign responsibilities and monitor work progress.",
          "Keep volunteers and other project stakeholders aligned on priorities and delivery.",
        ],
      },
      matosinhos: {
        title: "Volunteering in Matosinhos",
        period: "2025–Present",
        description: "Participate in volunteer initiatives across different areas, including animal welfare, support for people in need and nature conservation.",
      },
      jacVolunteer: {
        role: "Volunteer",
        description: "Contributed to a housing rehabilitation project in Porto, including insulation, plasterboard installation and improvements to the bathroom and kitchen.",
      },
    },
    education: {
      heading: "Education & Training",
      nau: {
        title: "Digital Project Management",
        skills: [
          "Digital project management",
          "Task planning",
          "Progress tracking",
          "Team coordination",
          "Communication",
          "Conflict resolution",
        ],
        items: [
          "Digital project fundamentals, task organisation, progress monitoring and follow-up.",
          "Team coordination, effective communication, conflict resolution and digital project management tools.",
        ],
      },
      frontEnd: {
        skills: ["Modular front-end architecture", "Application development"],
        description: "40-hour advanced front-end upskilling course, including a practical application focused on Module Federation and modular front-end architecture.",
      },
      fullStack: {
        description: "Completed intensive full-stack training with practical projects and teamwork.",
      },
      esag: {
        title: "IT Management Technician",
        economics: "Economics/Management",
        description: "Technical education in programming, IT and business management.",
      },
    },
  },
  pt: {
    lang: "pt-PT",
    nav: {
      switchLabel: "English",
      openModal: "Abrir ligações e transferências",
      closeModal: "Fechar",
    },
    modal: {
      linksHeading: "🌐 Ligações profissionais",
      playGame: "🎮 Jogar CV interativo",
      downloadHeading: "📄 Transferir Curriculum Vitae",
    },
    stickerAlt: "Autocolante do Flávio Silva",
    profile: {
      heading: "Perfil",
      about:
        "Programador Front-End com mais de 7 anos de experiência profissional no desenvolvimento de aplicações web, plataformas de e-commerce, dashboards analíticos e experiências interativas em tempo real. Forte domínio de React, JavaScript e TypeScript, com foco na arquitetura, usabilidade, performance e qualidade de código. Experiência em equipas Agile, colaboração com Product Owners, designers, QA e back-end, participando na análise de requisitos e definição de soluções. Experiência na formação e mentoria de novos programadores, com interesse pela aprendizagem contínua, exploração de novas tecnologias e melhoria de processos.",
    },
    contacts: {
      heading: "Contactos",
    },
    skills: {
      heading: "Competências",
      languages: ["Português", "Inglês", "Espanhol"],
    },
    work: {
      heading: "Experiência Profissional",
      itSector: {
        period: "2024–Presente",
        items: [
          "Desenvolvimento e manutenção de uma aplicação web interna para o Millennium BCP com React, TypeScript, Zustand e arquitetura Micro Front-End.",
          "Criação de interfaces responsivas e reutilizáveis a partir de Figma e integração de funcionalidades com APIs REST.",
          "Colaboração com Product Owners, Scrum Master, back-end, designers e cliente na clarificação de requisitos e avaliação de viabilidade técnica.",
          "Utilização de Azure DevOps para controlo de versões, acompanhamento de tarefas e entregas numa equipa Scrum.",
          "Participação no refinamento do backlog e planeamento de sprints, identificando impactos técnicos e clarificando detalhes de implementação.",
        ],
      },
      minderaSchool: {
        role: "Formador de Desenvolvimento Web",
        items: [
          "Formação em Java, HTML, CSS/SCSS, JavaScript, TypeScript, React, Redux, Git/GitHub e Figma.",
          "Preparação de exercícios práticos e projetos realistas, com acompanhamento do desenvolvimento e resolução de problemas.",
          "Mentoria a formandos e função de Product Owner num projeto interno da equipa de alunos, definindo objetivos e requisitos.",
          "Acompanhamento da evolução individual dos formandos, promovendo a resolução de problemas técnicos e o trabalho em equipa.",
        ],
      },
      ngg: {
        items: [
          "Desenvolvimento e manutenção de 6 websites de e-commerce de moda num monorepo (Alanui, Ambush, Heron Preston, Marcelo Burlon, Palm Angels e Off-White).",
          "Implementação de funcionalidades React e componentes reutilizáveis, com atenção à usabilidade, performance e manutenção.",
          "Resolução de problemas técnicos e contributo para testes e code reviews com Jest, Storybook e GitLab.",
          "Colaboração com Product Owners, QA e clientes na clarificação de requisitos e entrega contínua em Agile/Kanban.",
          "Apoio à entrega contínua nos seis websites, articulando requisitos e validação com QA e Product Owners.",
        ],
      },
      vrai: {
        items: [
          "Construção de dashboards e componentes reutilizáveis com React e TypeScript para visualização de dados.",
          "Integração de APIs e colaboração com designers na implementação de interfaces com base em Figma.",
          "Participação em cerimónias Scrum, code reviews e discussões técnicas entre equipas.",
          "Utilização de Redux para gestão de estado e Recharts para visualização de dados em interfaces de dashboards.",
        ],
      },
      gaming: {
        items: [
          "Desenvolvimento de jogos de casino para browser em tempo real com JavaScript, Phaser, PIXI e WebSockets.",
          "Desenvolvimento de um editor visual interno para uma game engine, além de jogos interativos para browser.",
          "Colaboração com designers, back-end e Product Owners no planeamento, estimativas e entregas.",
          "Implementação de sincronização em tempo real com serviços de servidor através de WebSockets.",
        ],
      },
      pcRecover: {
        role: "Técnico de Informática",
        period: "2019",
        items: [
          "Configuração e manutenção de equipamentos informáticos para assegurar o seu funcionamento.",
          "Diagnóstico e reparação de computadores, instalação de sistemas e configuração de equipamentos.",
          "Apoio a clientes na resolução de problemas técnicos.",
        ],
      },
      hospital: {
        role: "Estagiário de Desenvolvimento de Software",
        description: "Desenvolvimento de software em Java e consumo de uma API interna, apoiando a criação de soluções informáticas.",
      },
    },
    volunteering: {
      heading: "Voluntariado",
      jacCoordinator: {
        role: "Coordenador de Voluntários",
        period: "2026–Presente",
        items: [
          "Coordenação de voluntários e organização de atividades em projetos de reabilitação habitacional.",
          "Planeamento de tarefas, distribuição de responsabilidades e acompanhamento do progresso.",
          "Alinhamento de voluntários e outros intervenientes relativamente a prioridades e execução.",
        ],
      },
      matosinhos: {
        title: "Voluntariado em Matosinhos",
        period: "2025–Presente",
        description: "Participação em iniciativas de voluntariado em diversas áreas, incluindo bem-estar animal, apoio a pessoas em situação de necessidade e conservação da natureza.",
      },
      jacVolunteer: {
        role: "Voluntário",
        description: "Participação num projeto de reabilitação habitacional no Porto, incluindo isolamento, instalação de pladur e melhorias na casa de banho e cozinha.",
      },
    },
    education: {
      heading: "Educação e Formação",
      nau: {
        title: "Gestão de Projetos Digitais",
        skills: [
          "Gestão de projetos digitais",
          "Planeamento de tarefas",
          "Monitorização do progresso",
          "Coordenação de equipas",
          "Comunicação",
          "Resolução de conflitos",
        ],
        items: [
          "Fundamentos da gestão de projetos digitais, organização de tarefas, monitorização e acompanhamento do progresso.",
          "Coordenação de equipas, comunicação eficaz, resolução de conflitos e ferramentas digitais de gestão de projetos.",
        ],
      },
      frontEnd: {
        skills: ["Arquitetura modular de Front-End", "Desenvolvimento de aplicações"],
        description: "Formação avançada de Front-End de 40 horas, incluindo o desenvolvimento de uma aplicação prática centrada em Module Federation e arquitetura modular de Front-End.",
      },
      fullStack: {
        description: "Formação intensiva Full Stack com projetos práticos e trabalho em equipa.",
      },
      esag: {
        title: "Técnico de Informática de Gestão",
        economics: "Economia/Gestão",
        description: "Formação técnica em programação, informática e gestão.",
      },
    },
  },
};