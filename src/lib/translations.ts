export type Language = "en" | "ru" | "zh" | "tj"

export const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
      portfolio: "Portfolio",
      theme: {
        light: "Light",
        dark: "Dark",
        system: "System",
      },
    },
    hero: {
      badge: "Frontend Developer",
      greeting: "Hi, I'm Anush 👋",
      description1:
        "Frontend developer from Dushanbe, specializing in creating modern and dynamic web applications. I work with Next.js, React, and Tailwind CSS, turning ideas into interactive interfaces.",
      description2:
        "I love when code is logical, the interface is alive, and the result inspires. Every project for me is an opportunity to create something unique and functional.",
      viewProjects: "View Projects",
      contact: "Contact",
    },
    strengths: {
      title: "My Strengths",
      subtitle:
        "Every project is an opportunity to showcase not only technical skills but also personal qualities. Here's what helps me create quality and inspiring interfaces:",
      items: [
        {
          title: "Creative Thinking",
          description:
            "I love finding original solutions — not just writing code, but creating logic that looks smart and works beautifully. I often approach tasks as puzzles where elegance matters as much as the result.",
        },
        {
          title: "Attention to Detail",
          description:
            "I believe real frontend is not just functions, but aesthetics too. I pay attention to UI details, animations, and UX to make every page look logical and pleasant for users.",
        },
        {
          title: "Team Spirit",
          description:
            "I enjoy working in a team — discussing ideas, supporting others, and achieving results together. Team development experience (at Softclub Academy) taught me how important collaboration and respect for others' code is.",
        },
        {
          title: "Love for Learning",
          description:
            "I constantly learn new things: React, Next.js, Tailwind, Supabase, UI design, and animations. Interest in technology doesn't end after a course — it becomes a habit. This helps me grow quickly as a developer.",
        },
        {
          title: "Multilingualism and Openness",
          description:
            "I speak Tajik, Russian, English, and Chinese. This helps me understand different cultures and work approaches, easily communicate with clients and colleagues from different countries.",
        },
        {
          title: "Understanding Project Goals",
          description:
            "For me, it's important not just to complete a task, but to understand why it's needed — what the client's goal is, what they want the user to feel. This approach helps create meaningful interfaces.",
        },
      ],
    },
    projects: {
      title: "Featured Projects 3D",
      subtitle:
        "A selection of real-world applications I've designed, developed, and deployed using the MERN stack and modern technologies.",
      items: [
        {
          title: "Analytics Dashboard",
          description: "Real-time analytics platform with interactive charts and data visualization",
          tags: ["Next.js", "TypeScript", "Recharts"],
        },
        {
          title: "Chat Application",
          description: "Real-time messaging app with modern UI and seamless user experience",
          tags: ["React", "Socket.io", "Tailwind"],
        },
        {
          title: "E-commerce Platform",
          description: "Full-featured online store with payment integration and admin panel",
          tags: ["Next.js", "Stripe", "Supabase"],
        },
        {
          title: "Portfolio Website",
          description: "Creative portfolio showcase with smooth animations and 3D effects",
          tags: ["Next.js", "Framer Motion", "Three.js"],
        },
      ],
    },
    projectsPage: {
      title: "My Projects",
      subtitle:
        "I create projects that combine thoughtful UX, clear architecture, and visual dynamics. Each one is a step forward in my development as a developer.",
      viewLive: "View Live",
      viewCode: "View Code",
      projects: [
        {
          title: "Booking Platform",
          description:
            "A full-featured booking website with search functionality, payment integration, reviews, and real-time chat. Built with Next.js and Supabase, featuring dark theme, responsive design, user dashboard, and advanced filters.",
          longDescription:
            "This comprehensive booking platform showcases my ability to build complex, real-world applications. The project includes user authentication, real-time chat using Supabase realtime subscriptions, payment processing, and a sophisticated search system with multiple filters. The responsive design ensures a seamless experience across all devices.",
          role: "Solo Project - Full Stack Development",
          technologies: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS", "Stripe"],
          features: ["Real-time Chat", "Payment Integration", "Advanced Search", "User Reviews", "Dark Theme"],
          vercelUrl: "https://booking-platform.vercel.app",
          githubUrl: "https://github.com/anushervon/booking-platform",
        },
        {
          title: "E-commerce Store",
          description:
            "Built from scratch using HTML, CSS, and JavaScript. Features include shopping cart, product pages, reviews section, and fully responsive layout.",
          longDescription:
            "A vanilla JavaScript e-commerce project that demonstrates my understanding of core web technologies. This project includes dynamic cart management, product filtering, local storage for cart persistence, and a clean, modern UI built without any frameworks.",
          role: "Personal Project - Frontend Development",
          technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage"],
          features: ["Shopping Cart", "Product Filters", "Reviews System", "Responsive Design"],
          vercelUrl: "https://ecommerce-store-demo.vercel.app",
          githubUrl: "https://github.com/anushervon/ecommerce-store",
        },
        {
          title: "Instagram Clone",
          description:
            "Team project building an Instagram-style application with user profiles, posts, Reels videos, and likes. Developed using React and Firebase.",
          longDescription:
            "A collaborative project developed at Softclub Academy that replicates core Instagram features. This project taught me valuable lessons about team collaboration, code reviews, and working with Firebase for backend services. Features include image uploads, real-time likes, and video playback.",
          role: "Team Project - Softclub Academy",
          technologies: ["React", "Firebase", "CSS Modules", "React Router"],
          features: ["User Profiles", "Image Posts", "Video Reels", "Real-time Likes", "Comments"],
          vercelUrl: "https://instagram-clone-team.vercel.app",
          githubUrl: "https://github.com/softclub-team/instagram-clone",
        },
        {
          title: "Portfolio Website",
          description:
            "Current project - a dynamic website with animations, dark theme, built with Tailwind, Next.js, Framer Motion, and Shadcn. Developed as a showcase of my skills and experience.",
          longDescription:
            "This portfolio website represents my current skill level and design aesthetic. Built with the latest Next.js features, it includes smooth page transitions, scroll-triggered animations, multi-language support, and a sophisticated dark theme. The project demonstrates my ability to create polished, professional interfaces.",
          role: "In Development - Personal Branding",
          technologies: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion", "Shadcn UI"],
          features: ["Multi-language", "Dark/Light Theme", "Smooth Animations", "3D Effects", "Responsive"],
          vercelUrl: "https://anushervon-portfolio.vercel.app",
          githubUrl: "https://github.com/anushervon/portfolio",
        },
      ],
      cta: {
        title: "Let's Build Something Amazing Together",
        description:
          "I'm always excited to work on new projects and collaborate with talented people. Whether you have a project in mind or just want to connect, I'd love to hear from you.",
        button: "Get In Touch",
      },
    },
    about: {
      badge: "Frontend Developer",
      title: "About Me",
      intro:
        "Hi 👋 I'm Anush, a frontend developer from Dushanbe. I love turning ideas into living interfaces and creating projects where logic and visuals work as one.",
      passion:
        "I enjoy learning new technologies and love when code is not just a tool, but part of the creative process.",
      contactButton: "Contact Me",
      journeyTitle: "My Journey",
      journeyParagraphs: [
        "My journey started with a simple interest in how websites work. First steps were with HTML, CSS and JavaScript, then I decided to go further — enrolled in Softclub Academy, where I studied modern frontend and teamwork.",
        "During this time I created several projects: an e-commerce store, an Instagram clone in a team, and a booking platform where I implemented search, calendar, payment and chat. Each project helped me better understand how to connect design, logic and user experience.",
        "Now I'm developing towards Next.js and TypeScript, I love dark interfaces, animations and dynamics. I'm interested not just in coding — I want to create things that inspire and are convenient to use.",
      ],
      lookingForTitle: "What I'm Looking For",
      lookingForParagraphs: [
        "Currently I'm looking for growth opportunities — a job or internship where I can apply my knowledge and develop skills on real projects. It's important for me to be part of a team where there's inspiration, support and a common goal.",
        "I want to create interfaces that not only look beautiful, but also make users' lives easier. Open to collaborations, new ideas and interesting challenges 🚀",
      ],
    },
    experience: {
      title: "Experience",
      subtitle:
        "My journey is a combination of self-learning, practice, and team projects. I constantly try new technologies to grow and become better.",
      timeline: [
        {
          title: "Freelance Projects",
          period: "2024 - Present",
          description:
            "Working with clients on small and medium projects. Creating landing pages, responsive pages, optimizing interfaces and direct client interaction.",
          skills: ["Client Communication", "UI/UX", "Responsive Design", "Project Management"],
        },
        {
          title: "Softclub Academy",
          period: "2024",
          description:
            "Frontend development course. Learned HTML, CSS, JavaScript, React, Git, UI/UX basics and teamwork. Completed several educational projects.",
          skills: ["React", "JavaScript", "Git", "Team Collaboration"],
        },
        {
          title: "Team Projects",
          period: "2024",
          description:
            "Collaborative development of Instagram clone and other applications. Team experience: discussions, task breakdown, git-flow, backend interaction.",
          skills: ["Git Flow", "Code Review", "Agile", "Backend Integration"],
        },
        {
          title: "Personal Projects",
          period: "2024 - Present",
          description:
            "Creating booking website, e-commerce store and portfolio. Focus on architecture, design and user convenience. Using Next.js, Tailwind, Supabase.",
          skills: ["Next.js", "Tailwind CSS", "Supabase", "Full Stack"],
        },
      ],
      skillsTitle: "Skills & Technologies",
      skillsSubtitle: "Technologies I work with and constantly improve",
      cta: {
        title: "Ready to Create Something Great",
        description:
          "I'm always open to new opportunities and interesting projects. Let's discuss how we can work together!",
        button: "Contact Me",
      },
    },
    contact: {
      title: "Get In Touch",
      subtitle:
        "Have an idea, proposal, or just want to chat? Write to me — I'm always open to new connections and opportunities.",
      info: {
        title: "Contact Information",
        phone: "Phone",
        location: "Location",
        email: "Email",
        github: "GitHub",
        linkedin: "LinkedIn",
        telegram: "Telegram",
      },
      form: {
        title: "Send Me a Message",
        name: "Name",
        email: "Email",
        message: "Message",
        send: "Send Message",
        success: "Thank you! Message sent successfully 🚀",
      },
      cta: {
        title: "Let's Create Something Amazing",
        description:
          "Whether you have a project in mind or just want to connect, I'm excited to hear from you. Let's build the future together!",
      },
    },
  },
  ru: {
    nav: {
      home: "Главная",
      about: "Обо мне",
      projects: "Проекты",
      experience: "Опыт",
      contact: "Контакты",
      portfolio: "Портфолио",
      theme: {
        light: "Светлая",
        dark: "Темная",
        system: "Системная",
      },
    },
    hero: {
      badge: "Фронтенд-разработчик",
      greeting: "Привет, я Ануш 👋",
      description1:
        "Фронтенд-разработчик из Душанбе, специализирующийся на создании современных и динамичных веб-приложений. Работаю с Next.js, React и Tailwind CSS, превращая идеи в интерактивные интерфейсы.",
      description2:
        "Люблю, когда код логичен, интерфейс живой, а результат вдохновляет. Каждый проект для меня — это возможность создать что-то уникальное и функциональное.",
      viewProjects: "Посмотреть проекты",
      contact: "Связаться",
    },
    strengths: {
      title: "Мои сильные стороны",
      subtitle:
        "Каждый проект — это возможность проявить не только технические навыки, но и личные качества. Вот что помогает мне создавать качественные и вдохновляющие интерфейсы:",
      items: [
        {
          title: "Творческое мышление",
          description:
            "Я люблю искать оригинальные решения — не просто писать код, а создавать логику, которая выглядит умно и работает красиво. Часто подхожу к задачам как к головоломкам, где важно не просто результат, а элегантность решения.",
        },
        {
          title: "Внимание к деталям",
          description:
            "Считаю, что настоящий фронтенд — это не только функции, но и эстетика. Я обращаю внимание на мелочи в UI, анимациях и UX, чтобы каждая страница выглядела логично и приятно для пользователя.",
        },
        {
          title: "Командный дух",
          description:
            "Мне нравится работать в команде — обсуждать идеи, поддерживать других и вместе достигать результата. Опыт командной разработки (в Softclub Academy) помог мне понять, насколько важно взаимодействие и уважение к коду других.",
        },
        {
          title: "Любовь к обучению",
          description:
            "Я постоянно изучаю новое: React, Next.js, Tailwind, Supabase, UI-дизайн и анимации. Интерес к технологиям не заканчивается после курса — он становится привычкой. Именно это помогает мне быстро расти как разработчику.",
        },
        {
          title: "Многоязычность и открытость",
          description:
            "Знаю таджикский, русский, английский и китайский. Это помогает мне понимать разные культуры и подходы к работе, легко общаться с заказчиками и коллегами из разных стран.",
        },
        {
          title: "Понимание цели проекта",
          description:
            "Для меня важно не просто сделать задачу, а понять зачем она нужна — какая цель у клиента, что он хочет, чтобы почувствовал пользователь. Такой подход помогает создавать осмысленные интерфейсы.",
        },
      ],
    },
    projects: {
      title: "Избранные проекты 3D",
      subtitle:
        "Подборка реальных приложений, которые я спроектировал, разработал и развернул с использованием стека MERN и современных технологий.",
      items: [
        {
          title: "Панель аналитики",
          description: "Платформа аналитики в реальном времени с интерактивными графиками и визуализацией данных",
          tags: ["Next.js", "TypeScript", "Recharts"],
        },
        {
          title: "Чат-приложение",
          description: "Приложение для обмена сообщениями в реальном времени с современным UI",
          tags: ["React", "Socket.io", "Tailwind"],
        },
        {
          title: "E-commerce платформа",
          description: "Полнофункциональный интернет-магазин с интеграцией платежей и админ-панелью",
          tags: ["Next.js", "Stripe", "Supabase"],
        },
        {
          title: "Сайт-портфолио",
          description: "Креативная витрина портфолио с плавными анимациями и 3D-эффектами",
          tags: ["Next.js", "Framer Motion", "Three.js"],
        },
      ],
    },
    projectsPage: {
      title: "Мои проекты",
      subtitle:
        "Я создаю проекты, которые сочетают продуманный UX, чёткую архитектуру и визуальную динамику. Каждый из них — шаг вперёд в развитии как разработчика.",
      viewLive: "Посмотреть",
      viewCode: "Код",
      projects: [
        {
          title: "Платформа бронирования",
          description:
            "Полнофункциональный сайт бронирования с поиском, интеграцией платежей, отзывами и чатом в реальном времени. Создан на Next.js и Supabase с тёмной темой, адаптивным дизайном, личным кабинетом и расширенными фильтрами.",
          longDescription:
            "Эта комплексная платформа бронирования демонстрирует мою способность создавать сложные реальные приложения. Проект включает аутентификацию пользователей, чат в реальном времени с использованием Supabase realtime, обработку платежей и сложную систему поиска с множественными фильтрами. Адаптивный дизайн обеспечивает бесшовный опыт на всех устройствах.",
          role: "Личный проект - Full Stack разработка",
          technologies: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS", "Stripe"],
          features: [
            "Чат в реальном времени",
            "Интеграция платежей",
            "Расширенный поиск",
            "Отзывы пользователей",
            "Тёмная тема",
          ],
          vercelUrl: "https://booking-platform.vercel.app",
          githubUrl: "https://github.com/anushervon/booking-platform",
        },
        {
          title: "Интернет-магазин",
          description:
            "Создан с нуля на HTML, CSS и JavaScript. Включает корзину покупок, страницы товаров, раздел отзывов и полностью адаптивную вёрстку.",
          longDescription:
            "Проект интернет-магазина на чистом JavaScript, демонстрирующий моё понимание основных веб-технологий. Проект включает динамическое управление корзиной, фильтрацию товаров, сохранение корзины в local storage и чистый современный UI, созданный без фреймворков.",
          role: "Личный проект - Frontend разработка",
          technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage"],
          features: ["Корзина покупок", "Фильтры товаров", "Система отзывов", "Адаптивный дизайн"],
          vercelUrl: "https://ecommerce-store-demo.vercel.app",
          githubUrl: "https://github.com/anushervon/ecommerce-store",
        },
        {
          title: "Клон Instagram",
          description:
            "Командный проект по созданию приложения в стиле Instagram с профилями пользователей, постами, видео Reels и лайками. Разработан на React и Firebase.",
          longDescription:
            "Совместный проект, разработанный в Softclub Academy, воспроизводящий основные функции Instagram. Этот проект научил меня ценным урокам командной работы, code review и работе с Firebase для backend-сервисов. Включает загрузку изображений, лайки в реальном времени и воспроизведение видео.",
          role: "Командный проект - Softclub Academy",
          technologies: ["React", "Firebase", "CSS Modules", "React Router"],
          features: [
            "Профили пользователей",
            "Посты с изображениями",
            "Видео Reels",
            "Лайки в реальном времени",
            "Комментарии",
          ],
          vercelUrl: "https://instagram-clone-team.vercel.app",
          githubUrl: "https://github.com/softclub-team/instagram-clone",
        },
        {
          title: "Сайт-портфолио",
          description:
            "Текущий проект — динамичный сайт с анимациями, тёмной темой, созданный на Tailwind, Next.js, Framer Motion и Shadcn. Разрабатывается как витрина моих навыков и опыта.",
          longDescription:
            "Этот сайт-портфолио представляет мой текущий уровень навыков и дизайнерскую эстетику. Созданный с использованием новейших функций Next.js, он включает плавные переходы между страницами, анимации при прокрутке, поддержку нескольких языков и изысканную тёмную тему. Проект демонстрирует мою способность создавать отполированные профессиональные интерфейсы.",
          role: "В разработке - Личный брендинг",
          technologies: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion", "Shadcn UI"],
          features: ["Мультиязычность", "Тёмная/Светлая тема", "Плавные анимации", "3D эффекты", "Адаптивность"],
          vercelUrl: "https://anushervon-portfolio.vercel.app",
          githubUrl: "https://github.com/anushervon/portfolio",
        },
      ],
      cta: {
        title: "Давайте создадим что-то удивительное вместе",
        description:
          "Я всегда рад работать над новыми проектами и сотрудничать с талантливыми людьми. Если у вас есть проект или вы просто хотите связаться, я буду рад услышать от вас.",
        button: "Связаться",
      },
    },
    about: {
      badge: "Фронтенд-разработчик",
      title: "Обо мне",
      intro:
        "Привет 👋 Я Ануш, фронтенд-разработчик из Душанбе. Мне нравится превращать идеи в живые интерфейсы и создавать проекты, где логика и визуал работают как одно целое.",
      passion:
        "Я получаю удовольствие от изучения новых технологий и люблю, когда код — не просто инструмент, а часть творческого процесса.",
      contactButton: "Связаться со мной",
      journeyTitle: "Мой путь",
      journeyParagraphs: [
        "Мой путь начался с простого интереса к тому, как работают сайты. Первые шаги были с HTML, CSS и JavaScript, потом я решил пойти дальше — поступил в Softclub Academy, где изучал современный фронтенд и командную работу.",
        "За это время я создал несколько проектов: интернет-магазин, клон Instagram в команде, и платформу бронирования, где реализовал поиск, календарь, оплату и чат. Каждый проект помог мне лучше понять, как соединить дизайн, логику и пользовательский опыт.",
        "Сейчас я развиваюсь в сторону Next.js и TypeScript, люблю тёмные интерфейсы, анимации и динамику. Мне интересно не просто кодить — я хочу создавать вещи, которые вдохновляют и удобны в использовании.",
      ],
      lookingForTitle: "Что я ищу",
      lookingForParagraphs: [
        "Сейчас я ищу возможности для роста — работу или стажировку, где могу применить свои знания и развивать навыки на реальных проектах. Мне важно быть частью команды, где есть вдохновение, поддержка и общая цель.",
        "Я хочу создавать интерфейсы, которые не просто красиво выглядят, но и делают жизнь пользователей проще. Открыт для коллабораций, новых идей и интересных задач 🚀",
      ],
    },
    experience: {
      title: "Опыт",
      subtitle:
        "Мой путь — это сочетание самостоятельного изучения, практики и командных проектов. Я постоянно пробую новые технологии, чтобы расти и становиться лучше.",
      timeline: [
        {
          title: "Фриланс-проекты",
          period: "2024 - Настоящее время",
          description:
            "Работа с заказчиками на мелких и средних проектах. Создание лендингов, адаптивных страниц, оптимизация интерфейсов и взаимодействие с клиентами напрямую.",
          skills: ["Общение с клиентами", "UI/UX", "Адаптивный дизайн", "Управление проектами"],
        },
        {
          title: "Softclub Academy",
          period: "2024",
          description:
            "Обучение по курсу Frontend. Изучил HTML, CSS, JavaScript, React, Git, основы UI/UX и командной работы. Выполнил несколько учебных проектов.",
          skills: ["React", "JavaScript", "Git", "Командная работа"],
        },
        {
          title: "Командные проекты",
          period: "2024",
          description:
            "Совместная разработка Instagram-клона и других приложений. Опыт работы в команде: обсуждения, разбор задач, git-flow, взаимодействие с backend.",
          skills: ["Git Flow", "Code Review", "Agile", "Интеграция с backend"],
        },
        {
          title: "Личные проекты",
          period: "2024 - Настоящее время",
          description:
            "Создание сайта бронирования, интернет-магазина и портфолио. Акцент на архитектуру, дизайн и удобство пользователя. Использование Next.js, Tailwind, Supabase.",
          skills: ["Next.js", "Tailwind CSS", "Supabase", "Full Stack"],
        },
      ],
      skillsTitle: "Навыки и технологии",
      skillsSubtitle: "Технологии, с которыми я работаю и постоянно совершенствую",
      cta: {
        title: "Готов создать что-то великое",
        description:
          "Я всегда открыт для новых возможностей и интересных проектов. Давайте обсудим, как мы можем работать вместе!",
        button: "Связаться со мной",
      },
    },
    contact: {
      title: "Связаться со мной",
      subtitle:
        "Есть идея, предложение или просто хочешь пообщаться? Напиши мне — я всегда открыт для новых знакомств и возможностей.",
      info: {
        title: "Контактная информация",
        phone: "Телефон",
        location: "Местоположение",
        email: "Электронная почта",
        github: "GitHub",
        linkedin: "LinkedIn",
        telegram: "Telegram",
      },
      form: {
        title: "Отправить сообщение",
        name: "Имя",
        email: "Email",
        message: "Сообщение",
        send: "Отправить",
        success: "Спасибо! Сообщение отправлено 🚀",
      },
      cta: {
        title: "Давайте создадим что-то удивительное",
        description:
          "Если у вас есть проект или вы просто хотите связаться, я буду рад услышать от вас. Давайте вместе строить будущее!",
      },
    },
  },
  zh: {
    nav: {
      home: "主页",
      about: "关于",
      projects: "项目",
      experience: "经验",
      contact: "联系",
      portfolio: "作品集",
      theme: {
        light: "浅色",
        dark: "深色",
        system: "系统",
      },
    },
    hero: {
      badge: "前端开发者",
      greeting: "你好，我是阿努什 👋",
      description1:
        "来自杜尚别的前端开发者，专注于创建现代化和动态的网络应用程序。我使用 Next.js、React 和 Tailwind CSS，将想法转化为交互式界面。",
      description2: "我喜欢代码逻辑清晰、界面生动、结果令人振奋。对我来说，每个项目都是创造独特且实用的机会。",
      viewProjects: "查看项目",
      contact: "联系我",
    },
    strengths: {
      title: "我的优势",
      subtitle: "每个项目都是展示技术技能和个人品质的机会。以下是帮助我创建高质量和鼓舞人心的界面的因素：",
      items: [
        {
          title: "创造性思维",
          description:
            "我喜欢寻找原创解决方案——不仅仅是编写代码，而是创建看起来聪明且运行优美的逻辑。我经常将任务视为谜题，其中优雅与结果同样重要。",
        },
        {
          title: "注重细节",
          description:
            "我相信真正的前端不仅仅是功能，还有美学。我关注 UI 细节、动画和用户体验，使每个页面看起来合乎逻辑且令用户愉悦。",
        },
        {
          title: "团队精神",
          description:
            "我喜欢团队合作——讨论想法、支持他人并共同取得成果。团队开发经验（在 Softclub Academy）教会了我协作和尊重他人代码的重要性。",
        },
        {
          title: "热爱学习",
          description:
            "我不断学习新事物：React、Next.js、Tailwind、Supabase、UI 设计和动画。对技术的兴趣不会在课程结束后结束——它成为一种习惯。这帮助我快速成长为开发者。",
        },
        {
          title: "多语言和开放性",
          description:
            "我会说塔吉克语、俄语、英语和中文。这帮助我理解不同的文化和工作方法，轻松与来自不同国家的客户和同事沟通。",
        },
        {
          title: "理解项目目标",
          description:
            "对我来说，重要的不仅仅是完成任务，而是理解为什么需要它——客户的目标是什么，他们希望用户感受到什么。这种方法有助于创建有意义的界面。",
        },
      ],
    },
    projects: {
      title: "精选项目 3D",
      subtitle: "我使用 MERN 堆栈和现代技术设计、开发和部署的真实应用程序精选。",
      items: [
        {
          title: "分析仪表板",
          description: "具有交互式图表和数据可视化的实时分析平台",
          tags: ["Next.js", "TypeScript", "Recharts"],
        },
        {
          title: "聊天应用",
          description: "具有现代 UI 和无缝用户体验的实时消息应用",
          tags: ["React", "Socket.io", "Tailwind"],
        },
        {
          title: "电子商务平台",
          description: "具有支付集成和管理面板的全功能在线商店",
          tags: ["Next.js", "Stripe", "Supabase"],
        },
        {
          title: "作品集网站",
          description: "具有流畅动画和 3D 效果的创意作品集展示",
          tags: ["Next.js", "Framer Motion", "Three.js"],
        },
      ],
    },
    projectsPage: {
      title: "我的项目",
      subtitle: "我创建结合周到的用户体验、清晰架构和视觉动态的项目。每一个都是我作为开发者成长的一步。",
      viewLive: "查看演示",
      viewCode: "查看代码",
      projects: [
        {
          title: "预订平台",
          description:
            "功能齐全的预订网站，具有搜索功能、支付集成、评论和实时聊天。使用 Next.js 和 Supabase 构建，具有深色主题、响应式设计、用户仪表板和高级过滤器。",
          longDescription:
            "这个综合预订平台展示了我构建复杂真实应用程序的能力。该项目包括用户身份验证、使用 Supabase 实时订阅的实时聊天、支付处理和具有多个过滤器的复杂搜索系统。响应式设计确保在所有设备上都有无缝体验。",
          role: "个人项目 - 全栈开发",
          technologies: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS", "Stripe"],
          features: ["实时聊天", "支付集成", "高级搜索", "用户评论", "深色主题"],
          vercelUrl: "https://booking-platform.vercel.app",
          githubUrl: "https://github.com/anushervon/booking-platform",
        },
        {
          title: "电子商务商店",
          description: "使用 HTML、CSS 和 JavaScript 从头构建。功能包括购物车、产品页面、评论部分和完全响应式布局。",
          longDescription:
            "一个原生 JavaScript 电子商务项目，展示了我对核心 Web 技术的理解。该项目包括动态购物车管理、产品过滤、购物车持久化的本地存储，以及无需任何框架构建的干净现代 UI。",
          role: "个人项目 - 前端开发",
          technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage"],
          features: ["购物车", "产品过滤器", "评论系统", "响应式设计"],
          vercelUrl: "https://ecommerce-store-demo.vercel.app",
          githubUrl: "https://github.com/anushervon/ecommerce-store",
        },
        {
          title: "Instagram 克隆",
          description:
            "团队项目，构建具有用户个人资料、帖子、Reels 视频和点赞的 Instagram 风格应用程序。使用 React 和 Firebase 开发。",
          longDescription:
            "在 Softclub Academy 开发的协作项目，复制了 Instagram 的核心功能。这个项目教会了我关于团队协作、代码审查和使用 Firebase 后端服务的宝贵经验。功能包括图像上传、实时点赞和视频播放。",
          role: "团队项目 - Softclub Academy",
          technologies: ["React", "Firebase", "CSS Modules", "React Router"],
          features: ["用户个人资料", "图片帖子", "视频 Reels", "实时点赞", "评论"],
          vercelUrl: "https://instagram-clone-team.vercel.app",
          githubUrl: "https://github.com/softclub-team/instagram-clone",
        },
        {
          title: "作品集网站",
          description:
            "当前项目 - 具有动画、深色主题的动态网站，使用 Tailwind、Next.js、Framer Motion 和 Shadcn 构建。作为我的技能和经验的展示而开发。",
          longDescription:
            "这个作品集网站代表了我当前的技能水平和设计美学。使用最新的 Next.js 功能构建，它包括流畅的页面过渡、滚动触发的动画、多语言支持和精致的深色主题。该项目展示了我创建精美专业界面的能力。",
          role: "开发中 - 个人品牌",
          technologies: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion", "Shadcn UI"],
          features: ["多语言", "深色/浅色主题", "流畅动画", "3D 效果", "响应式"],
          vercelUrl: "https://anushervon-portfolio.vercel.app",
          githubUrl: "https://github.com/anushervon/portfolio",
        },
      ],
      cta: {
        title: "让我们一起创造令人惊叹的东西",
        description:
          "我总是很高兴参与新项目并与有才华的人合作。无论您有项目想法还是只是想联系，我都很乐意听到您的声音。",
        button: "联系我",
      },
    },
    about: {
      badge: "前端开发者",
      title: "关于我",
      intro: "你好 👋 我是阿努什，来自杜尚别的前端开发者。我喜欢将想法转化为生动的界面，创建逻辑和视觉完美结合的项目。",
      passion: "我喜欢学习新技术，热爱代码不仅仅是工具，而是创作过程的一部分。",
      contactButton: "联系我",
      journeyTitle: "我的旅程",
      journeyParagraphs: [
        "我的旅程始于对网站工作原理的简单兴趣。最初的步骤是 HTML、CSS 和 JavaScript，然后我决定更进一步——进入 Softclub Academy，在那里我学习了现代前端和团队合作。",
        "在此期间，我创建了几个项目：一个电子商务商店、一个团队的 Instagram 克隆，以及一个预订平台，我在其中实现了搜索、日历、支付和聊天。每个项目都帮助我更好地理解如何连接设计、逻辑和用户体验。",
        "现在我正在向 Next.js 和 TypeScript 发展，我喜欢深色界面、动画和动态效果。我感兴趣的不仅仅是编码——我想创造能够激励人心且使用方便的东西。",
      ],
      lookingForTitle: "我在寻找什么",
      lookingForParagraphs: [
        "目前我正在寻找成长机会——一份工作或实习，在那里我可以应用我的知识并在真实项目中发展技能。对我来说，成为一个有灵感、支持和共同目标的团队的一部分很重要。",
        "我想创建不仅看起来漂亮，而且让用户生活更轻松的界面。对合作、新想法和有趣的挑战持开放态度 🚀",
      ],
    },
    experience: {
      title: "经验",
      subtitle: "我的旅程是自学、实践和团队项目的结合。我不断尝试新技术以成长和变得更好。",
      timeline: [
        {
          title: "自由职业项目",
          period: "2024 - 至今",
          description: "与客户合作开展小型和中型项目。创建落地页、响应式页面、优化界面和直接客户互动。",
          skills: ["客户沟通", "UI/UX", "响应式设计", "项目管理"],
        },
        {
          title: "Softclub Academy",
          period: "2024",
          description:
            "前端开发课程。学习了 HTML、CSS、JavaScript、React、Git、UI/UX 基础和团队合作。完成了几个教育项目。",
          skills: ["React", "JavaScript", "Git", "团队协作"],
        },
        {
          title: "团队项目",
          period: "2024",
          description: "协作开发 Instagram 克隆和其他应用程序。团队经验：讨论、任务分解、git-flow、后端交互。",
          skills: ["Git Flow", "代码审查", "敏捷", "后端集成"],
        },
        {
          title: "个人项目",
          period: "2024 - 至今",
          description:
            "创建预订网站、电子商务商店和作品集。专注于架构、设计和用户便利性。使用 Next.js、Tailwind、Supabase。",
          skills: ["Next.js", "Tailwind CSS", "Supabase", "全栈"],
        },
      ],
      skillsTitle: "技能和技术",
      skillsSubtitle: "我使用并不断改进的技术",
      cta: {
        title: "准备创造伟大的东西",
        description: "我总是对新机会和有趣的项目持开放态度。让我们讨论如何合作！",
        button: "联系我",
      },
    },
    contact: {
      title: "联系我",
      subtitle: "有想法、建议或只是想聊天？给我写信——我总是对新的联系和机会持开放态度。",
      info: {
        title: "联系信息",
        phone: "电话",
        location: "位置",
        email: "电子邮件",
        github: "GitHub",
        linkedin: "LinkedIn",
        telegram: "Telegram",
      },
      form: {
        title: "发送消息",
        name: "姓名",
        email: "电子邮件",
        message: "消息",
        send: "发送消息",
        success: "谢谢！消息已成功发送 🚀",
      },
      cta: {
        title: "让我们创造令人惊叹的东西",
        description: "无论您有项目想法还是只是想联系，我都很高兴听到您的声音。让我们一起建设未来！",
      },
    },
  },
  tj: {
    nav: {
      home: "Асосӣ",
      about: "Дар бораи ман",
      projects: "Лоиҳаҳо",
      experience: "Таҷриба",
      contact: "Тамос",
      portfolio: "Портфолио",
      theme: {
        light: "Равшан",
        dark: "Торик",
        system: "Системавӣ",
      },
    },
    hero: {
      badge: "Таҳиягари Frontend",
      greeting: "Салом, ман Ануш ҳастам 👋",
      description1:
        "Таҳиягари frontend аз Душанбе, ки дар эҷоди барномаҳои веб-и муосир ва динамикӣ тахассус дорам. Бо Next.js, React ва Tailwind CSS кор мекунам ва ғояҳоро ба интерфейсҳои интерактивӣ табдил медиҳам.",
      description2:
        "Ман дӯст медорам, ки код мантиқӣ бошад, интерфейс зинда бошад ва натиҷа илҳомбахш бошад. Ҳар лоиҳа барои ман имконияти эҷоди чизе беназир ва функсионалӣ аст.",
      viewProjects: "Дидани лоиҳаҳо",
      contact: "Тамос гиред",
    },
    strengths: {
      title: "Тарафҳои қавии ман",
      subtitle:
        "Ҳар лоиҳа имконияти нишон додани на танҳо малакаҳои техникӣ, балки сифатҳои шахсӣ аст. Инҳо чизҳое ҳастанд, ки ба ман кӯмак мекунанд интерфейсҳои босифат ва илҳомбахш эҷод кунам:",
      items: [
        {
          title: "Тафаккури эҷодӣ",
          description:
            "Ман дӯст медорам ҳалҳои оригиналӣ пайдо кунам — на танҳо код нависам, балки мантиқе эҷод кунам, ки зирак баnazar расад ва зебо кор кунад. Ман аксар вақт ба вазифаҳо ҳамчун муаммоҳо муносибат мекунам, ки дар он ҷо нафосат ба андозаи натиҷа муҳим аст.",
        },
        {
          title: "Диққат ба ҷузъиёт",
          description:
            "Ман боварӣ дорам, ки frontend-и воқеӣ на танҳо функсияҳо, балки эстетика низ аст. Ман ба ҷузъиёти UI, анимацияҳо ва UX диққат медиҳам, то ки ҳар саҳифа мантиқӣ ва барои корбарон хушоянд баnazar расад.",
        },
        {
          title: "Рӯҳияи дастаҷамъӣ",
          description:
            "Ман дӯст медорам дар даста кор кунам — ғояҳоро муҳокима кунам, дигаронро дастгирӣ кунам ва якҷоя ба натиҷа расам. Таҷрибаи таҳияи дастаҷамъӣ (дар Softclub Academy) ба ман омӯхт, ки ҳамкорӣ ва эҳтироми коди дигарон чӣ қадар муҳим аст.",
        },
        {
          title: "Ишқ ба омӯзиш",
          description:
            "Ман доимо чизҳои нав меомӯзам: React, Next.js, Tailwind, Supabase, тарроҳии UI ва анимацияҳо. Шавқ ба технология баъд аз курс тамом намешавад — он одат мешавад. Ин ба ман кӯмак мекунад, ки ҳамчун таҳиягар зуд рушд кунам.",
        },
        {
          title: "Бисёрзабонӣ ва кушодагӣ",
          description:
            "Ман тоҷикӣ, русӣ, англисӣ ва хитоӣ медонам. Ин ба ман кӯмак мекунад, ки фарҳангҳо ва равишҳои гуногуни кориро фаҳмам ва бо муштариён ва ҳамкорон аз кишварҳои гуногун осон муошират кунам.",
        },
        {
          title: "Фаҳмиши ҳадафҳои лоиҳа",
          description:
            "Барои ман маанилори бори ҳадафҳои лоиҳа барои маанилори натиҷа аст — қайси қадам аст, ки ман кунам, ва қайси маани барои ман аст.",
        },
      ],
    },
    projects: {
      title: "Лоиҳаҳои саламандар",
      subtitle:
        "Ман дар даста кори барномаҳои веб-и муосир ва динамикӣ тақсим кардам, ки бо MERN стек ва технологияҳои муоддали кор кардам.",
      items: [
        {
          title: "Панельи аналитика",
          description: "Платформа аналитики бо графикҳои интерактивӣ ва аз натиҷаи барномаи муоддали",
          tags: ["Next.js", "TypeScript", "Recharts"],
        },
        {
          title: "Чат-барнома",
          description: "Платформа бо интерфейс бо қадами муоддали ва натиҷаи барномаи муоддали",
          tags: ["React", "Socket.io", "Tailwind"],
        },
        {
          title: "E-commerce платформа",
          description:
            "Барнома бо қадами муоддали, корзинаи сардор, борбори продукт ва панельи иштирори иштироркунанда",
          tags: ["Next.js", "Stripe", "Supabase"],
        },
        {
          title: "Сайт-портфолио",
          description: "Барнома бо анимацияҳои плавда ва эффектҳои 3D",
          tags: ["Next.js", "Framer Motion", "Three.js"],
        },
      ],
    },
    projectsPage: {
      title: "Мои лоиҳаҳо",
      subtitle:
        "Ман лоиҳаҳои дар бораи UX бо қадами муоддали, архитектура бо қадами мантиқӣ ва динамика бо қадами визуалӣ тақсим кардам.",
      viewLive: "Дидани натиҷаи барнома",
      viewCode: "Дидани коди барнома",
      projects: [
        {
          title: "Платформаи бронидашти",
          description:
            "Барнома бо қадами муоддали, корзинаи сардор, борбори продукт ва панельи иштирори иштироркунанда",
          longDescription:
            "Барнома бо қадами муоддали, корзинаи сардор, борбори продукт ва панельи иштирори иштироркунанда",
          role: "Лоиҳаи саламандар - Full Stack разработка",
          technologies: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS", "Stripe"],
          features: [
            "Чат бо қадами муоддали",
            "Интеграцияи пайтахон",
            "Ҷустуҷу бо қадами муоддали",
            "Натиҷаи муштариён",
            "Торик тема",
          ],
          vercelUrl: "https://booking-platform.vercel.app",
          githubUrl: "https://github.com/anushervon/booking-platform",
        },
        {
          title: "E-commerce дастона",
          description:
            "Барнома бо қадами муоддали, корзинаи сардор, борбори продукт ва панельи иштирори иштироркунанда",
          longDescription:
            "Барнома бо қадами муоддали, корзинаи сардор, борбори продукт ва панельи иштирори иштироркунанда",
          role: "Лоиҳаи саламандар - Frontend разработка",
          technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage"],
          features: ["Корзинаи сардор", "Фильтрҳои продукт", "Системаи натиҷаи муштариён", "Дизайн бо қадами мантиқӣ"],
          vercelUrl: "https://ecommerce-store-demo.vercel.app",
          githubUrl: "https://github.com/anushervon/ecommerce-store",
        },
        {
          title: "Клони Instagram",
          description:
            "Лоиҳаи даста, бо интерфейс бо қадами муоддали, корзинаи сардор, борбори продукт ва панельи иштирори иштироркунанда",
          longDescription:
            "Лоиҳаи даста, бо интерфейс бо қадами муоддали, корзинаи сардор, борбори продукт ва панельи иштирори иштироркунанда",
          role: "Лоиҳаи даста - Softclub Academy",
          technologies: ["React", "Firebase", "CSS Modules", "React Router"],
          features: [
            "Профилии корбар",
            "Постҳо бо зурафшон",
            "Видео Reels",
            "Лайки бо қадами муоддали",
            "Натиҷаи муштариён",
          ],
          vercelUrl: "https://instagram-clone-team.vercel.app",
          githubUrl: "https://github.com/softclub-team/instagram-clone",
        },
        {
          title: "Сайт-портфолио",
          description:
            "Лоиҳаи саламандар - барнома бо анимацияҳои плавда, торик тема, бо Tailwind, Next.js, Framer Motion ва Shadcn тақсим кардам. Дар бораи натиҷаи барномаи ман тақсим кардам.",
          longDescription:
            "Лоиҳаи саламандар - барнома бо анимацияҳои плавда, торик тема, бо Tailwind, Next.js, Framer Motion ва Shadcn тақсим кардам. Дар бораи натиҷаи барномаи ман тақсим кардам.",
          role: "Иштироркунанда - Бренди ман",
          technologies: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion", "Shadcn UI"],
          features: [
            "Мультиязыкӣ",
            "Торик/Равшан тема",
            "Анимацияҳои плавда",
            "Эффектҳои 3D",
            "Дизайн бо қадами мантиқӣ",
          ],
          vercelUrl: "https://anushervon-portfolio.vercel.app",
          githubUrl: "https://github.com/anushervon/portfolio",
        },
      ],
      cta: {
        title: "Давам куним бо қадами муоддали",
        description:
          "Ман дар бораи натиҷаи барномаи саламандар ва даста кори бо муштариён ва ҳамкорони талантли кори хоби ман аст. Агар узро аз ман иштирор кунам ё фақат ҳоби бар ман иштирор кунам, ман ҳами тақсим кардам.",
        button: "Тамос гиред",
      },
    },
    about: {
      badge: "Таҳиягари Frontend",
      title: "Дар бораи ман",
      intro:
        "Салом 👋 Ман Ануш ҳастам, таҳиягари frontend аз Душанбе. Ман дӯст медорам, ки ғояҳоро ба интерфейсҳои интерактивӣ табдил медиҳам ва лоиҳаҳои дар бораи ман тақсим кардам.",
      passion:
        "Ман дӯст медорам, ки технологияҳои навро омӯзам ва дӯст медорам, ки код — не танҳо инструмент аст, балки қадами творчии процесс аст.",
      contactButton: "Тамос гиред",
      journeyTitle: "Мои путь",
      journeyParagraphs: [
        "Мои путь дар бораи дӯст медорам, ки қандай барнома аст. Аз мун барои қадами аз HTML, CSS ва JavaScript, дар бораи даста кор ман дар Softclub Academy тақсим кардам, ки таможнаи frontend-и ман ва даста кор аст.",
        "Дар бораи ин қадам, ман лоиҳаҳои навро тақсим кардам: дастонаи e-commerce, дастонаи Instagram бо қадами даста, ва платформаи бронидашти бо қадами фильтр, календар, пайтахон ва чат.",
        "Аз мун, ман дӯст медорам, ки қандай барнома аст, дар бораи даста кор ман дар Softclub Academy тақсим кардам, ки таможнаи frontend-и ман ва даста кор аст.",
      ],
      lookingForTitle: "Ман дар бораи қандай лоиҳа иштирор кунам",
      lookingForParagraphs: [
        "Аз мун, ман дар бораи даста кор ман дар Softclub Academy тақсим кардам, ки таможнаи frontend-и ман ва даста кор аст.",
        "Ман дӯст медорам, ки қандай барнома аст, дар бораи даста кор ман дар Softclub Academy тақсим кардам, ки таможнаи frontend-и ман ва даста кор аст.",
      ],
    },
    experience: {
      title: "Таҷриба",
      subtitle:
        "Роҳи ман — ин омезиши худомӯзӣ, амалия ва лоиҳаҳои дастаҷамъӣ аст. Ман доимо технологияҳои навро санҷида, барои рушд ва беҳтар шудан.",
      timeline: [
        {
          title: "Лоиҳаҳои фриланс",
          period: "2024 - Ҳоло",
          description:
            "Кор бо муштариён дар лоиҳаҳои хурд ва миёна. Эҷоди саҳифаҳои фурудӣ, саҳифаҳои мутобиқшаванда, оптимизатсияи интерфейсҳо ва муошират бо муштариён бевосита.",
          skills: ["Муошират бо муштариён", "UI/UX", "Тарроҳии мутобиқшаванда", "Идоракунии лоиҳа"],
        },
        {
          title: "Softclub Academy",
          period: "2024",
          description:
            "Курси таҳияи Frontend. HTML, CSS, JavaScript, React, Git, асосҳои UI/UX ва кори дастаҷамъиро омӯхтам. Якчанд лоиҳаи таълимиро иҷро кардам.",
          skills: ["React", "JavaScript", "Git", "Кори дастаҷамъӣ"],
        },
        {
          title: "Лоиҳаҳои дастаҷамъӣ",
          period: "2024",
          description:
            "Таҳияи ҳамкории клони Instagram ва дигар барномаҳо. Таҷрибаи кори дастаҷамъӣ: муҳокимаҳо, таҷзияи вазифаҳо, git-flow, муошират бо backend.",
          skills: ["Git Flow", "Баррасии код", "Agile", "Интегратсия бо backend"],
        },
        {
          title: "Лоиҳаҳои шахсӣ",
          period: "2024 - Ҳоло",
          description:
            "Эҷоди сайти бронкунӣ, мағозаи интернетӣ ва портфолио. Таваҷҷуҳ ба меъморӣ, тарроҳӣ ва қулайии корбар. Истифодаи Next.js, Tailwind, Supabase.",
          skills: ["Next.js", "Tailwind CSS", "Supabase", "Full Stack"],
        },
      ],
      skillsTitle: "Малакаҳо ва технологияҳо",
      skillsSubtitle: "Технологияҳое, ки бо онҳо кор мекунам ва доимо беҳтар мекунам",
      cta: {
        title: "Омодаам чизе бузург эҷод кунам",
        description:
          "Ман ҳамеша барои имкониятҳои нав ва лоиҳаҳои ҷолиб кушода ҳастам. Биёед муҳокима кунем, ки чӣ тавр метавонем якҷоя кор кунем!",
        button: "Бо ман тамос гиред",
      },
    },
    contact: {
      title: "Бо ман тамос гиред",
      subtitle:
        "Ғоя, пешниҳод ё танҳо мехоҳед гуфтугӯ кунед? Ба ман нависед — ман ҳамеша барои шиносоиҳо ва имкониятҳои нав кушода ҳастам.",
      info: {
        title: "Маълумоти тамос",
        phone: "Телефон",
        location: "Ҷойгиршавӣ",
        email: "Почтаи электронӣ",
        github: "GitHub",
        linkedin: "LinkedIn",
        telegram: "Telegram",
      },
      form: {
        title: "Паём фиристед",
        name: "Ном",
        email: "Email",
        message: "Паём",
        send: "Фиристодан",
        success: "Ташаккур! Паём фиристода шуд 🚀",
      },
      cta: {
        title: "Биёед чизе ҳайратангез эҷод кунем",
        description:
          "Агар шумо лоиҳа дошта бошед ё танҳо мехоҳед тамос гиред, ман хурсанд мешавам аз шумо бишнавам. Биёед оянда якҷоя бунёд кунем!",
      },
    },
  },
}
