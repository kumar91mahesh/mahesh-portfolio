import { motion } from 'framer-motion'
import { GraduationCap, Calendar, MapPin } from 'lucide-react'

const Education = () => {
  const education = [
    {
      degree: 'B.Tech in Information Technology',
      institution: 'WCTM, Gurgaon',
      location: 'Gurgaon',
      year: '2009 - 2013',
      gpa: '63%',
      description: 'Focused on information technology fundamentals, software development, and computer science principles.',
      achievements: [
        'Completed degree in Information Technology',
        'Studied software development fundamentals',
        'Learned computer science principles',
        'Gained foundation in IT systems'
      ],
      relevantCourses: [
        'Information Technology',
        'Software Development',
        'Computer Science',
        'Database Systems',
        'Web Development',
        'Programming Fundamentals'
      ]
    },
    {
      degree: 'Senior Secondary',
      institution: 'S D Adarsh Vidyalaya, Gurgaon',
      location: 'Gurgaon',
      year: '2008 - 2009',
      gpa: '63%',
      description: 'Completed senior secondary education with focus on science and mathematics.',
      achievements: [
        'Completed Senior Secondary Education',
        'Science Stream',
        'Mathematics and Science Focus',
        'Academic Excellence'
      ],
      relevantCourses: [
        'Mathematics',
        'Physics',
        'Chemistry',
        'English',
        'Computer Science',
        'General Studies'
      ]
    }
  ]

  return (
    <section id="education" className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Education
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            My academic background and achievements that have shaped my technical 
            foundation and problem-solving approach.
          </p>
        </motion.div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={`${edu.institution}-${edu.degree}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                <div className="mb-4 lg:mb-0">
                  <div className="flex items-center mb-3">
                    <GraduationCap className="w-6 h-6 text-primary-600 mr-3" />
                    <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                      {edu.degree}
                    </h3>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-400 mb-2">
                    <span className="font-medium">{edu.institution}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-400 mb-2">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{edu.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{edu.year}</span>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary-600 mb-1">
                    {edu.gpa}
                  </div>
                  <div className="text-gray-600 dark:text-gray-400 text-sm">
                    Score
                  </div>
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">
                {edu.description}
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Key Achievements:
                  </h4>
                  <ul className="space-y-2">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span className="text-gray-600 dark:text-gray-300">
                          {achievement}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Relevant Courses:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {edu.relevantCourses.map((course) => (
                      <span
                        key={course}
                        className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm rounded-full"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 bg-white dark:bg-gray-900 rounded-xl p-8 shadow-lg"
        >
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            Additional Information
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Passions
              </h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm rounded-full">
                  Technology
                </span>
                <span className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm rounded-full">
                  Travel
                </span>
                <span className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm rounded-full">
                  Music
                </span>
                <span className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm rounded-full">
                  Learning
                </span>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Personal Details
              </h4>
              <div className="space-y-2 text-gray-600 dark:text-gray-300">
                <div><strong>Date of Birth:</strong> 16 August 1991</div>
                <div><strong>Location:</strong> Gurgaon, India</div>
                <div><strong>Experience:</strong> 10+ Years</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education 