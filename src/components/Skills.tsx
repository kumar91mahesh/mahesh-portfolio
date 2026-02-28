import { motion } from 'framer-motion'
import { Code, Database, Cloud, Palette, Users, Zap } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages & Frameworks',
      icon: <Code className="w-6 h-6" />,
      skills: [
        'ReactJS', 'Redux', 'JavaScript (ES6)', 'TypeScript', 'Node.js', 'Express', 'HTML5', 'SCSS', 'Tailwind'
      ]
    },
    {
      title: 'Testing & Tools',
      icon: <Zap className="w-6 h-6" />,
      skills: [
        'RTL', 'Karma', 'Git', 'Webpack', 'npm', 'Jira', 'REST APIs'
      ]
    },
    {
      title: 'Databases',
      icon: <Database className="w-6 h-6" />,
      skills: [
        'MongoDB', 'SQL'
      ]
    },
    {
      title: 'Other Tools & Libraries',
      icon: <Cloud className="w-6 h-6" />,
      skills: [
        'Three.js', 'Cordova', 'PhoneGap', 'Apache', 'nginx'
      ]
    },
    {
      title: 'Soft Skills',
      icon: <Users className="w-6 h-6" />,
      skills: [
        'Creative Problem-Solving', 'Collaborative Mindset', 'Analytical Thinking', 'Team Mentorship',
        'Communication', 'Cross-functional Collaboration'
      ]
    },
    {
      title: 'Domain Experience',
      icon: <Palette className="w-6 h-6" />,
      skills: [
        'Fintech', 'SaaS', 'AR (Augmented Reality)', 'Marketing Automation', 'Enterprise UI Design',
        'Performance Optimization'
      ]
    }
  ]

  return (
    <section id="skills" className="section-padding">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A comprehensive set of technical and soft skills that enable me to deliver 
            exceptional results across various domains of frontend development.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center mb-4">
                <div className="text-primary-600 mr-3">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Experience Level */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 rounded-xl p-8"
        >
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
            Experience Levels
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">10+</div>
              <div className="text-gray-600 dark:text-gray-400">Years of Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">20+</div>
              <div className="text-gray-600 dark:text-gray-400">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">15+</div>
              <div className="text-gray-600 dark:text-gray-400">Technologies Mastered</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills 