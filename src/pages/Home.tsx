export default function Home() {
  const skills = [
    {
      category: 'Frontend',
      items: ['React', 'TypeScript', 'Next.js', 'Vue.js', 'Angular'],
    },
    {
      category: 'State Management',
      items: ['Redux', 'Zustand', 'Jotai', 'React Query'],
    },
    {
      category: 'Styling',
      items: ['TailwindCSS', 'CSS-in-JS', 'Styled Components', 'Sass'],
    },
    {
      category: 'Tools',
      items: ['Vite', 'Webpack', 'ESLint', 'Jest', 'Cypress'],
    },
  ]

  const experience = [
    {
      company: 'ASUS Tech Inc.',
      role: 'Senior Frontend Engineer',
      period: '2022 - Present',
      achievements: [
        'Led migration of legacy Angular app to React, improving performance by 40%',
        'Architected micro-frontend architecture serving 2M+ daily active users',
        'Reduced bundle size by 60% through code splitting and tree shaking',
      ],
    },
    {
      company: 'Tiktok Pte',
      role: 'Frontend Engineer',
      period: '2019 - 2022',
      achievements: [
        'Built design system from scratch, reducing development time by 35%',
        'Implemented CI/CD pipelines reducing deployment time from 2 hours to 15 minutes',
        'Mentored team of 5 junior developers',
      ],
    },
    {
      company: 'Digital Agency',
      role: 'Frontend Developer',
      period: '2017 - 2019',
      achievements: [
        'Delivered 20+ client projects with 100% on-time delivery rate',
        'Optimized websites achieving 90+ PageSpeed scores',
        'Collaborated with designers to implement pixel-perfect UIs',
      ],
    },
  ]

  const projects = [
    {
      title: 'E-Commerce Platform',
      type: 'Enterprise',
      year: '2023',
      description:
        'Led development of a high-performance e-commerce platform handling $50M+ in annual transactions. Implemented advanced caching strategies, optimized Core Web Vitals, and achieved 99.9% uptime.',
      tags: ['React', 'TypeScript', 'Next.js'],
      metrics: '2M+ users, 40% performance improvement',
      color: 'blue',
    },
    {
      title: 'Design System Library',
      type: 'Open Source',
      year: '2022',
      description:
        'Architected and built a comprehensive design system with 100+ reusable components. Integrated with Storybook, automated visual regression testing, and reduced development time by 35%.',
      tags: ['React', 'TypeScript', 'Storybook', 'TailwindCSS', 'Jest'],
      metrics: '50+ developers, 100+ components',
      color: 'purple',
    },
    {
      title: 'Real-time Dashboard',
      type: 'Enterprise',
      year: '2023',
      description:
        'Built a real-time analytics dashboard processing 1M+ events per minute. Implemented WebSocket connections, data visualization with D3.js, and optimized rendering for 60fps performance.',
      tags: ['React', 'TypeScript', 'WebSocket', 'D3.js', 'Redux'],
      metrics: '1M+ events/min, 60fps rendering',
      color: 'pink',
    },
    {
      title: 'Mobile-First Web App',
      type: 'Client Work',
      year: '2021',
      description:
        'Developed a progressive web app with offline capabilities and push notifications. Achieved 95+ Lighthouse scores across all metrics and increased user engagement by 45%.',
      tags: ['React', 'PWA', 'Service Workers', 'IndexedDB', 'Web Push'],
      metrics: '95+ Lighthouse score, 45% engagement increase',
      color: 'blue',
    },
    {
      title: 'Micro-Frontend Architecture',
      type: 'Enterprise',
      year: '2022',
      description:
        'Designed and implemented a micro-frontend architecture using Module Federation. Enabled independent deployments, reduced build times by 50%, and improved team velocity.',
      tags: ['React', 'Webpack 5', 'Module Federation'],
      metrics: '50% faster builds, 8 teams',
      color: 'purple',
    },
    {
      title: 'Accessibility-First Component Library',
      type: 'Open Source',
      year: '2021',
      description:
        'Created an accessibility-first component library with WCAG 2.1 AA compliance. All components include full keyboard navigation, screen reader support, and ARIA attributes.',
      tags: ['React', 'TypeScript', 'A11y', 'Jest', 'Testing Library'],
      metrics: 'WCAG 2.1 AA compliant, 100% coverage',
      color: 'pink',
    },
  ]

  const colorClasses = {
    blue: {
      border: 'border-blue-300 dark:border-blue-700',
      bg: 'bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/50 dark:to-blue-800/50',
      hover: 'hover:border-blue-500 dark:hover:border-blue-500',
      title: 'text-blue-900 dark:text-blue-100',
      text: 'text-blue-700 dark:text-blue-300',
      tag: 'from-blue-100 to-blue-200 dark:from-blue-800/50 dark:to-blue-700/50 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-700',
    },
    purple: {
      border: 'border-purple-300 dark:border-purple-700',
      bg: 'bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/50 dark:to-purple-800/50',
      hover: 'hover:border-purple-500 dark:hover:border-purple-500',
      title: 'text-purple-900 dark:text-purple-100',
      text: 'text-purple-700 dark:text-purple-300',
      tag: 'from-purple-100 to-pink-100 dark:from-purple-800/50 dark:to-pink-800/50 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-700',
    },
    pink: {
      border: 'border-pink-300 dark:border-pink-700',
      bg: 'bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/50 dark:to-pink-800/50',
      hover: 'hover:border-pink-500 dark:hover:border-pink-500',
      title: 'text-pink-900 dark:text-pink-100',
      text: 'text-pink-700 dark:text-pink-300',
      tag: 'from-pink-100 to-pink-200 dark:from-pink-800/50 dark:to-pink-700/50 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-700',
    },
  }

  return (
    <div className="space-y-12 sm:space-y-16 md:space-y-24 animate-fade-in">
      {/* Hero Section */}
      <section className="text-center space-y-4 sm:space-y-6" id="home">
        <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <h1 className="mb-4 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent px-4">
            Senior Frontend Engineer
          </h1>
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-blue-700 dark:text-blue-300 font-medium px-4">
            Building exceptional user experiences with modern web technologies
          </p>
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <p className="mx-auto max-w-3xl text-base sm:text-lg text-blue-600 dark:text-blue-400 px-4">
            8+ years of experience architecting scalable frontend solutions,
            leading engineering teams, and delivering products used by millions
            of users.
          </p>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="grid gap-6 sm:gap-8 md:grid-cols-3" id="highlights">
        <div
          className="rounded-2xl border-2 border-blue-200 dark:border-blue-700 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/50 dark:to-blue-800/50 p-6 sm:p-8 shadow-lg dark:shadow-blue-900/20 transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-blue-400 dark:hover:border-blue-500 animate-scale-in"
          style={{ animationDelay: '0.2s' }}
        >
          <div className="mb-4 text-3xl sm:text-4xl">🚀</div>
          <h2 className="mb-3 text-xl sm:text-2xl font-bold text-blue-900 dark:text-blue-100">
            Performance First
          </h2>
          <p className="text-sm sm:text-base text-blue-700 dark:text-blue-300 leading-relaxed">
            Optimized applications with sub-100ms load times, achieving 95+
            Lighthouse scores. Expert in code splitting, lazy loading, and
            bundle optimization.
          </p>
        </div>
        <div
          className="rounded-2xl border-2 border-purple-200 dark:border-purple-700 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/50 dark:to-purple-800/50 p-6 sm:p-8 shadow-lg dark:shadow-purple-900/20 transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-purple-400 dark:hover:border-purple-500 animate-scale-in"
          style={{ animationDelay: '0.4s' }}
        >
          <div className="mb-4 text-3xl sm:text-4xl">✨</div>
          <h2 className="mb-3 text-xl sm:text-2xl font-bold text-purple-900 dark:text-purple-100">
            Design Systems
          </h2>
          <p className="text-sm sm:text-base text-purple-700 dark:text-purple-300 leading-relaxed">
            Built and maintained design systems serving 50+ developers. Created
            reusable component libraries with Storybook and comprehensive
            documentation.
          </p>
        </div>
        <div
          className="rounded-2xl border-2 border-pink-200 dark:border-pink-700 bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/50 dark:to-pink-800/50 p-6 sm:p-8 shadow-lg dark:shadow-pink-900/20 transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-pink-400 dark:hover:border-pink-500 animate-scale-in"
          style={{ animationDelay: '0.6s' }}
        >
          <div className="mb-4 text-3xl sm:text-4xl">🎯</div>
          <h2 className="mb-3 text-xl sm:text-2xl font-bold text-pink-900 dark:text-pink-100">
            Team Leadership
          </h2>
          <p className="text-sm sm:text-base text-pink-700 dark:text-pink-300 leading-relaxed">
            Led cross-functional teams of 8+ engineers. Established coding
            standards, mentored junior developers, and drove technical
            decision-making.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="mx-auto max-w-4xl space-y-8 sm:space-y-12" id="about">
        <div className="animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4 px-4">
            About Me
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-blue-700 dark:text-blue-300 px-4">
            I'm a Senior Frontend Engineer with 8+ years of experience building
            scalable, performant web applications. I specialize in React
            ecosystems, design systems, and team leadership. Passionate about
            creating exceptional user experiences while maintaining clean,
            maintainable code.
          </p>
        </div>

        <div
          className="space-y-6 animate-fade-in-up"
          style={{ animationDelay: '0.2s' }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-blue-900 dark:text-blue-100 px-4">
            Experience
          </h3>
          <div className="space-y-4 sm:space-y-6">
            {experience.map((exp, index) => (
              <div
                key={index}
                className="rounded-xl border-2 border-blue-200 dark:border-blue-700 bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-blue-900/30 p-4 sm:p-6 shadow-lg dark:shadow-blue-900/20 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] animate-scale-in"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 gap-2">
                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-blue-900 dark:text-blue-100">
                      {exp.role}
                    </h4>
                    <p className="text-blue-600 dark:text-blue-300 font-semibold text-sm sm:text-base">
                      {exp.company}
                    </p>
                  </div>
                  <span className="text-xs sm:text-sm text-blue-500 dark:text-blue-400 font-medium bg-blue-100 dark:bg-blue-800/50 px-3 py-1 rounded-full self-start sm:self-auto">
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-2 mt-4">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start text-blue-700 dark:text-blue-300">
                      <span className="text-blue-500 dark:text-blue-400 mr-2">✓</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div
          className="space-y-6 animate-fade-in-up"
          style={{ animationDelay: '0.6s' }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-blue-900 dark:text-blue-100 px-4">
            Technical Skills
          </h3>
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="rounded-xl border-2 border-purple-200 dark:border-purple-700 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 p-6 shadow-md dark:shadow-purple-900/20 transition-all duration-300 hover:shadow-lg animate-scale-in"
                style={{ animationDelay: `${0.7 + index * 0.1}s` }}
              >
                <h4 className="text-lg font-bold text-purple-900 dark:text-purple-100 mb-3">
                  {skill.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map(item => (
                    <span
                      key={item}
                      className="px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-800/50 dark:to-pink-800/50 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium border border-purple-200 dark:border-purple-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="space-y-6 sm:space-y-10" id="projects">
        <div className="animate-fade-in-up px-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Featured Projects
          </h2>
          <p className="text-base sm:text-lg text-blue-700 dark:text-blue-300">
            A selection of projects showcasing expertise in modern frontend
            development, performance optimization, and scalable architecture.
          </p>
        </div>
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const colors =
              colorClasses[project.color as keyof typeof colorClasses]
            return (
              <div
                key={index}
                className={`group rounded-2xl border-2 ${colors.border} ${colors.bg} p-4 sm:p-6 shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 ${colors.hover} animate-scale-in`}
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              >
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-800/50 px-2 sm:px-3 py-1 rounded-full">
                    {project.type}
                  </span>
                  <span className="text-xs text-blue-500 dark:text-blue-400 font-medium">
                    {project.year}
                  </span>
                </div>
                <h3
                  className={`mb-3 text-xl sm:text-2xl font-bold ${colors.title}`}
                >
                  {project.title}
                </h3>
                <p
                  className={`mb-4 text-sm sm:text-base leading-relaxed ${colors.text}`}
                >
                  {project.description}
                </p>
                <div className="mb-4">
                  <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2">
                    📊 {project.metrics}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className={`px-3 py-1 bg-gradient-to-r ${colors.tag} rounded-full text-xs font-medium border`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Contact Section */}
      <section
        className="mx-auto max-w-4xl space-y-8 sm:space-y-12"
        id="contact"
      >
        <div className="text-center animate-fade-in-up px-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Get in Touch
          </h2>
          <p className="text-base sm:text-lg text-blue-700 dark:text-blue-300">
            Let's discuss how we can work together to build something amazing.
          </p>
        </div>

        <div className="mx-auto max-w-2xl px-4">
          <div
            className="animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="rounded-2xl border-2 border-purple-200 dark:border-purple-700 bg-gradient-to-br from-white to-purple-50 dark:from-gray-800 dark:to-purple-900/30 p-4 sm:p-6 md:p-8 shadow-lg dark:shadow-purple-900/20">
              <h3 className="text-xl sm:text-2xl font-bold text-purple-900 dark:text-purple-100 mb-4 sm:mb-6">
                Send a Message
              </h3>
              <form className="space-y-4 sm:space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-purple-900 dark:text-purple-100 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full rounded-lg border-2 border-purple-200 dark:border-purple-700 bg-white dark:bg-gray-700 px-4 py-3 shadow-sm transition-all focus:border-purple-400 dark:focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-700 text-blue-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-purple-900 dark:text-purple-100 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full rounded-lg border-2 border-purple-200 dark:border-purple-700 bg-white dark:bg-gray-700 px-4 py-3 shadow-sm transition-all focus:border-purple-400 dark:focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-700 text-blue-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-purple-900 dark:text-purple-100 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    className="w-full rounded-lg border-2 border-purple-200 dark:border-purple-700 bg-white dark:bg-gray-700 px-4 py-3 shadow-sm transition-all focus:border-purple-400 dark:focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-700 text-blue-900 dark:text-gray-100 resize-none placeholder-gray-400 dark:placeholder-gray-500"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-500 px-6 py-3 font-semibold text-white shadow-lg dark:shadow-blue-900/30 transition-all duration-300 hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
