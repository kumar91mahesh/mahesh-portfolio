import { motion } from 'framer-motion'
import { Calendar, MapPin, Building } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      title: 'Computer Scientist II',
      company: 'Adobe Systems',
      location: 'Noida',
      period: 'Dec 2021 - Present',
      description: 'Leading development of Adobe Campaign Classic/Adobe Experience Cloud (Marketing & Web analytics) with focus on Web UI architecture, testing, and deployment strategy.',
      responsibilities: [
        'Adobe Campaign Classic/Adobe Experience Cloud (Marketing & Web analytics) - Development of the Web UI from scratch owning various areas like architecture, testing and deployment strategy',
        'Enhanced user experience using ReactJS, ES6, and SCSS, optimizing component rendering and interactivity',
        'Unified Onboarding systems for various SPAs in the application'
      ],
      technologies: ['ReactJS', 'ES6', 'SCSS', 'Adobe Campaign', 'Adobe Experience Cloud']
    },
    {
      title: 'Senior Software Engineer',
      company: 'Altran (Capgemini Engineering)',
      location: 'Gurgaon',
      period: 'Nov 2020 - Dec 2021',
      description: 'Built comprehensive scheduling dashboard and implemented responsive design patterns with modular architecture.',
      responsibilities: [
        'Built an entire scheduling dashboard from scratch using ReactJS and Webpack',
        'Implemented responsive design patterns and modular architecture to ensure scalability'
      ],
      technologies: ['ReactJS', 'Webpack', 'Responsive Design', 'Modular Architecture']
    },
    {
      title: 'Senior Software Engineer',
      company: 'Paisabazaar.com',
      location: 'Gurgaon',
      period: 'Feb 2018 - Nov 2020',
      description: 'Led frontend development for credit card journey including comparison tools, eligibility checker, and application flows.',
      responsibilities: [
        'Led frontend development for the credit card journey, including comparison tools, eligibility checker, and application flows',
        'Built reusable UI components, improving performance and code maintainability'
      ],
      technologies: ['ReactJS', 'JavaScript', 'UI Components', 'Performance Optimization']
    },
    {
      title: 'Software Engineer',
      company: 'Times Internet (Alive AR Lab)',
      location: 'Gurgaon',
      period: 'Nov 2016 - Feb 2018',
      description: 'Developed AR features and CMS tools using Angular 2.x, AR.js, and SCSS for interactive augmentation on print media.',
      responsibilities: [
        'Developed AR features and CMS tools using Angular 2.x, AR.js, and SCSS',
        'Delivered multiple campaign solutions with interactive augmentation on print media'
      ],
      technologies: ['Angular 2.x', 'AR.js', 'SCSS', 'AR Features', 'CMS Tools']
    },
    {
      title: 'Software Engineer',
      company: 'Wizni Software',
      location: 'Gurgaon',
      period: 'May 2015 - Nov 2016',
      description: 'Contributed to full-stack development using AngularJS, Node.js, and MongoDB for various modules.',
      responsibilities: [
        'Contributed to full-stack development using AngularJS, Node.js, and MongoDB',
        'Integrated modules for inventory management, certification, and user feedback'
      ],
      technologies: ['AngularJS', 'Node.js', 'MongoDB', 'Full-Stack Development']
    },
    {
      title: 'Software Engineer',
      company: 'Raseo Technologies',
      location: 'Gurgaon',
      period: 'Sep 2013 - May 2015',
      description: 'Created mobile-friendly UIs using PhoneGap, AngularJS, and Express with end-to-end development experience.',
      responsibilities: [
        'Created mobile-friendly UIs using PhoneGap, AngularJS, and Express',
        'Participated in end-to-end development, from data modeling to deployment'
      ],
      technologies: ['PhoneGap', 'AngularJS', 'Express', 'Mobile UI', 'Data Modeling']
    }
  ]

  return (
    <section id="experience" className="section-padding">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Work Experience
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            My professional journey in frontend development, showcasing growth and 
            contributions across different organizations and technologies.
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <motion.div
              key={`${experience.company}-${experience.title}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                <div className="mb-4 lg:mb-0">
                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                    {experience.title}
                  </h3>
                  <div className="flex items-center text-gray-600 dark:text-gray-400 mb-2">
                    <Building className="w-4 h-4 mr-2" />
                    <span className="font-medium">{experience.company}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-400 mb-2">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{experience.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{experience.period}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">
                {experience.description}
              </p>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Key Responsibilities:
                </h4>
                <ul className="space-y-3">
                  {experience.responsibilities.map((responsibility, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-gray-600 dark:text-gray-300">
                        {responsibility}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Experience Summary */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 rounded-xl p-8"
        >
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
            Career Highlights
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">10+</div>
              <div className="text-gray-600 dark:text-gray-400">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">6</div>
              <div className="text-gray-600 dark:text-gray-400">Companies Worked</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">15+</div>
              <div className="text-gray-600 dark:text-gray-400">Technologies Used</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience 