import { motion } from 'framer-motion'
import { User, Target, Award } from 'lucide-react'

const About = () => {
  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <User className="w-8 h-8 text-primary-600 mr-3" />
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  Professional Summary
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                Results-driven Frontend Developer with 10+ years of experience building scalable, 
                user-centric web and mobile applications. Expert in ReactJS, JavaScript, HTML5, 
                and SCSS, with a strong background in designing performance-optimized UIs for 
                enterprise-scale platforms. Proven success in delivering complex products across 
                fintech, SaaS, AR, and marketing automation sectors.
              </p>
            </div>
          </motion.div>

          {/* Key Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <Target className="w-6 h-6 text-primary-600 mr-3" />
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Focus Areas
                </h4>
              </div>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Frontend Development</li>
                <li>• ReactJS & JavaScript</li>
                <li>• Performance Optimization</li>
                <li>• Enterprise UI Design</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <Award className="w-6 h-6 text-primary-600 mr-3" />
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Key Strengths
                </h4>
              </div>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Creative Problem-Solving</li>
                <li>• Collaborative Mindset</li>
                <li>• Analytical Thinking</li>
                <li>• Team Mentorship</li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 bg-white dark:bg-gray-900 rounded-xl p-8 shadow-lg"
        >
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            What I Do
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="text-lg font-medium text-gray-900 dark:text-white">
                Development
              </h4>
              <p className="text-gray-600 dark:text-gray-300">
                I build robust, scalable frontend applications using ReactJS, JavaScript, and modern 
                web technologies. From concept to deployment, I ensure clean, maintainable code that 
                meets business requirements and delivers exceptional user experiences.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-lg font-medium text-gray-900 dark:text-white">
                Collaboration
              </h4>
              <p className="text-gray-600 dark:text-gray-300">
                I work closely with cross-functional teams to deliver high-quality solutions. 
                I believe in knowledge sharing and mentoring to help teams grow and succeed together, 
                with a focus on creative problem-solving and analytical thinking.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About 