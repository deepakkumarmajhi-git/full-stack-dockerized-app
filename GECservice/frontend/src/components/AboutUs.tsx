import { motion } from 'motion/react';
import { Heart, Users, Target, Award } from 'lucide-react';

export function AboutUs() {
  const values = [
    {
      icon: Heart,
      title: 'Cultural Heritage',
      description: 'Preserving and celebrating our rich cultural traditions',
    },
    {
      icon: Users,
      title: 'Community Unity',
      description: 'Bringing people together through art and celebration',
    },
    {
      icon: Target,
      title: 'Talent Platform',
      description: 'Providing a stage for emerging artists to shine',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Promoting high-quality cultural performances',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-orange-50 to-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl text-purple-900 mb-4">About Sharat Utsav</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            A grand celebration of culture, tradition, and artistic excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Story Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-purple-200">
              <h3 className="text-2xl text-purple-900 mb-4">Our Story</h3>
              <p className="text-gray-700 mb-4">
                Sharat Utsav began in 2010 as a small community gathering to celebrate the autumn harvest season. 
                Over the years, it has grown into one of the most anticipated cultural festivals in the region, 
                attracting thousands of participants and spectators.
              </p>
              <p className="text-gray-700 mb-4">
                Our festival celebrates the essence of Indian culture through various art forms including dance, 
                music, theater, and culinary arts. We believe in providing a platform where traditional meets 
                contemporary, and where artists of all ages can showcase their talents.
              </p>
              <p className="text-gray-700">
                Each year, Sharat Utsav brings together diverse communities, fostering cultural exchange and 
                mutual appreciation. It's not just an event; it's a movement to preserve our heritage while 
                embracing innovation.
              </p>
            </div>
          </motion.div>

          {/* Vision & Mission */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-8 shadow-lg text-white">
              <h3 className="text-2xl mb-4">Our Vision</h3>
              <p className="opacity-90 mb-6">
                To become the premier cultural festival that celebrates and preserves Indian heritage while 
                inspiring the next generation of artists and cultural ambassadors.
              </p>
              <h3 className="text-2xl mb-4">Our Mission</h3>
              <ul className="space-y-3 opacity-90">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Provide a world-class platform for cultural performances and competitions</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Promote traditional art forms among youth</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Foster community engagement and cultural exchange</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Support and recognize emerging talent</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl text-purple-900 mb-8 text-center">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow duration-300 border-2 border-purple-100"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="text-lg text-purple-900 mb-2">{value.title}</h4>
                  <p className="text-gray-600 text-sm">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Organizing Team */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-white rounded-2xl p-8 shadow-lg border-2 border-purple-200"
        >
          <h3 className="text-3xl text-purple-900 mb-6 text-center">Organizing Committee</h3>
          <p className="text-gray-700 text-center max-w-3xl mx-auto mb-8">
            Sharat Utsav is organized by a dedicated team of cultural enthusiasts, artists, and community leaders 
            who work tirelessly throughout the year to bring this spectacular event to life. Our committee comprises 
            volunteers from various fields including arts, education, hospitality, and event management.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-purple-100 px-6 py-3 rounded-full">
              <span className="text-purple-900">Cultural Committee</span>
            </div>
            <div className="bg-pink-100 px-6 py-3 rounded-full">
              <span className="text-pink-900">Event Management</span>
            </div>
            <div className="bg-orange-100 px-6 py-3 rounded-full">
              <span className="text-orange-900">Technical Team</span>
            </div>
            <div className="bg-blue-100 px-6 py-3 rounded-full">
              <span className="text-blue-900">Volunteer Corps</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
