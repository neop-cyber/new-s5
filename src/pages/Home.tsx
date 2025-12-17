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
      border: 'border-blue-300',
      bg: 'bg-gradient-to-br from-blue-50 to-blue-100',
      hover: 'hover:border-blue-500',
      title: 'text-blue-900',
      text: 'text-blue-700',
      tag: 'from-blue-100 to-blue-200 text-blue-700 border-blue-200',
    },
    purple: {
      border: 'border-purple-300',
      bg: 'bg-gradient-to-br from-purple-50 to-purple-100',
      hover: 'hover:border-purple-500',
      title: 'text-purple-900',
      text: 'text-purple-700',
      tag: 'from-purple-100 to-pink-100 text-purple-700 border-purple-200',
    },
    pink: {
      border: 'border-pink-300',
      bg: 'bg-gradient-to-br from-pink-50 to-pink-100',
      hover: 'hover:border-pink-500',
      title: 'text-pink-900',
      text: 'text-pink-700',
      tag: 'from-pink-100 to-pink-200 text-pink-700 border-pink-200',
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
          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-blue-700 font-medium px-4">
            Building exceptional user experiences with modern web technologies
          </p>
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <p className="mx-auto max-w-3xl text-base sm:text-lg text-blue-600 px-4">
            8+ years of experience architecting scalable frontend solutions,
            leading engineering teams, and delivering products used by millions
            of users.
          </p>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="grid gap-6 sm:gap-8 md:grid-cols-3" id="highlights">
        <div
          className="rounded-2xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100 p-6 sm:p-8 shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-blue-400 animate-scale-in"
          style={{ animationDelay: '0.2s' }}
        >
          <div className="mb-4 text-3xl sm:text-4xl">🚀</div>
          <h2 className="mb-3 text-xl sm:text-2xl font-bold text-blue-900">
            Performance First
          </h2>
          <p className="text-sm sm:text-base text-blue-700 leading-relaxed">
            Optimized applications with sub-100ms load times, achieving 95+
            Lighthouse scores. Expert in code splitting, lazy loading, and
            bundle optimization.
          </p>
        </div>
        <div
          className="rounded-2xl border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-purple-100 p-6 sm:p-8 shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-purple-400 animate-scale-in"
          style={{ animationDelay: '0.4s' }}
        >
          <div className="mb-4 text-3xl sm:text-4xl">✨</div>
          <h2 className="mb-3 text-xl sm:text-2xl font-bold text-purple-900">
            Design Systems
          </h2>
          <p className="text-sm sm:text-base text-purple-700 leading-relaxed">
            Built and maintained design systems serving 50+ developers. Created
            reusable component libraries with Storybook and comprehensive
            documentation.
          </p>
        </div>
        <div
          className="rounded-2xl border-2 border-pink-200 bg-gradient-to-br from-pink-50 to-pink-100 p-6 sm:p-8 shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-pink-400 animate-scale-in"
          style={{ animationDelay: '0.6s' }}
        >
          <div className="mb-4 text-3xl sm:text-4xl">🎯</div>
          <h2 className="mb-3 text-xl sm:text-2xl font-bold text-pink-900">
            Team Leadership
          </h2>
          <p className="text-sm sm:text-base text-pink-700 leading-relaxed">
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
          <p className="text-base sm:text-lg leading-relaxed text-blue-700 px-4">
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
          <h3 className="text-2xl sm:text-3xl font-bold text-blue-900 px-4">
            Experience
          </h3>
          <div className="space-y-4 sm:space-y-6">
            {experience.map((exp, index) => (
              <div
                key={index}
                className="rounded-xl border-2 border-blue-200 bg-gradient-to-br from-white to-blue-50 p-4 sm:p-6 shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02] animate-scale-in"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 gap-2">
                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-blue-900">
                      {exp.role}
                    </h4>
                    <p className="text-blue-600 font-semibold text-sm sm:text-base">
                      {exp.company}
                    </p>
                  </div>
                  <span className="text-xs sm:text-sm text-blue-500 font-medium bg-blue-100 px-3 py-1 rounded-full self-start sm:self-auto">
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-2 mt-4">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start text-blue-700">
                      <span className="text-blue-500 mr-2">✓</span>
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
          <h3 className="text-2xl sm:text-3xl font-bold text-blue-900 px-4">
            Technical Skills
          </h3>
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="rounded-xl border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 p-6 shadow-md transition-all duration-300 hover:shadow-lg animate-scale-in"
                style={{ animationDelay: `${0.7 + index * 0.1}s` }}
              >
                <h4 className="text-lg font-bold text-purple-900 mb-3">
                  {skill.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map(item => (
                    <span
                      key={item}
                      className="px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 rounded-full text-sm font-medium border border-purple-200"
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
          <p className="text-base sm:text-lg text-blue-700">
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
                  <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 sm:px-3 py-1 rounded-full">
                    {project.type}
                  </span>
                  <span className="text-xs text-blue-500 font-medium">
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
                  <p className="text-sm font-semibold text-blue-600 mb-2">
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
          <p className="text-base sm:text-lg text-blue-700">
            Let's discuss how we can work together to build something amazing.
          </p>
        </div>

        <div className="mx-auto max-w-2xl px-4">
          <div
            className="animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="rounded-2xl border-2 border-purple-200 bg-gradient-to-br from-white to-purple-50 p-4 sm:p-6 md:p-8 shadow-lg">
              <h3 className="text-xl sm:text-2xl font-bold text-purple-900 mb-4 sm:mb-6">
                Send a Message
              </h3>
              <form className="space-y-4 sm:space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-purple-900 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full rounded-lg border-2 border-purple-200 bg-white px-4 py-3 shadow-sm transition-all focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 text-blue-900"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-purple-900 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full rounded-lg border-2 border-purple-200 bg-white px-4 py-3 shadow-sm transition-all focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 text-blue-900"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-purple-900 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    className="w-full rounded-lg border-2 border-purple-200 bg-white px-4 py-3 shadow-sm transition-all focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 text-blue-900 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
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
