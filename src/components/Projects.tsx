import { motion } from 'framer-motion'
import { ExternalLink, Github, Play } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: 'Adobe Campaign Classic UI',
      description: 'Developed the Web UI from scratch for Adobe Campaign Classic/Adobe Experience Cloud, owning architecture, testing, and deployment strategy.',
      technologies: ['ReactJS', 'ES6', 'SCSS', 'Adobe Campaign', 'Adobe Experience Cloud'],
      image: '/api/placeholder/400/250',
      github: 'https://github.com/kumar91mahesh',
      demo: '#',
      featured: true
    },
    {
      title: 'Scheduling Dashboard',
      description: 'Built an entire scheduling dashboard from scratch using ReactJS and Webpack with responsive design patterns and modular architecture.',
      technologies: ['ReactJS', 'Webpack', 'Responsive Design', 'Modular Architecture'],
      image: '/api/placeholder/400/250',
      github: 'https://github.com/kumar91mahesh',
      demo: '#',
      featured: true
    },
    {
      title: 'Credit Card Journey Platform',
      description: 'Led frontend development for credit card journey including comparison tools, eligibility checker, and application flows.',
      technologies: ['ReactJS', 'JavaScript', 'UI Components', 'Performance Optimization'],
      image: '/api/placeholder/400/250',
      github: 'https://github.com/kumar91mahesh',
      demo: '#',
      featured: false
    },
    {
      title: 'AR Campaign Solutions',
      description: 'Developed AR features and CMS tools using Angular 2.x, AR.js, and SCSS for interactive augmentation on print media.',
      technologies: ['Angular 2.x', 'AR.js', 'SCSS', 'AR Features', 'CMS Tools'],
      image: '/api/placeholder/400/250',
      github: 'https://github.com/kumar91mahesh',
      demo: '#',
      featured: false
    },
    {
      title: 'Inventory Management System',
      description: 'Contributed to full-stack development using AngularJS, Node.js, and MongoDB for inventory management modules.',
      technologies: ['AngularJS', 'Node.js', 'MongoDB', 'Full-Stack Development'],
      image: '/api/placeholder/400/250',
      github: 'https://github.com/kumar91mahesh',
      demo: '#',
      featured: false
    },
    {
      title: 'Mobile-Friendly UI Components',
      description: 'Created mobile-friendly UIs using PhoneGap, AngularJS, and Express with end-to-end development experience.',
      technologies: ['PhoneGap', 'AngularJS', 'Express', 'Mobile UI', 'Data Modeling'],
      image: '/api/placeholder/400/250',
      github: 'https://github.com/kumar91mahesh',
      demo: '#',
      featured: false
    }
  ]

  return (
    <section id="projects" className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A collection of projects that showcase my skills in frontend development, 
            user experience design, and problem-solving abilities across various domains.
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {projects.filter(p => p.featured).map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="h-48 bg-gradient-to-br from-primary-500 to-blue-600 flex items-center justify-center">
                <div className="text-white text-4xl font-bold opacity-20">
                  {project.title.split(' ')[0]}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <Github className="w-5 h-5 mr-2" />
                    Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5 mr-2" />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Projects */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
            Other Projects
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.filter(p => !p.featured).map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="h-32 bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center">
                <div className="text-white text-2xl font-bold opacity-20">
                  {project.title.split(' ')[0]}
                </div>
              </div>
              <div className="p-4">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {project.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <Play className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/kumar91mahesh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors"
          >
            <Github className="w-5 h-5 mr-2" />
            View More on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects 