// import { motion } from 'motion/react';
// import { Music, Sparkles, Camera, Mic, User, Shirt } from 'lucide-react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

// const events = [
//   {
//     id: 'ramp-walk',
//     title: 'Ramp Walk',
//     description: 'Showcase your style and confidence on the runway. Express yourself through fashion and grace.',
//     link:"https://drive.google.com/uc?export=view&id=1zP3OWwuaeTVZ5rCA2sh_G90iKt0U3xzu",
//     icon: User,
//     image: 'https://images.unsplash.com/photo-1543728069-a3f97c5a2f32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc2hvdyUyMHJ1bndheXxlbnwxfHx8fDE3NjE1Nzk3ODR8MA&ixlib=rb-4.1.0&q=80&w=1080',
//     color: 'from-pink-500 to-rose-500',
//   },
//   {
//     id: 'dance',
//     title: 'Dance Competition',
//     description: 'Express yourself through mesmerizing dance performances. Classical, contemporary, and folk forms welcome.',
//     icon: Sparkles,
//     image: 'https://images.unsplash.com/photo-1661899566773-f65dc6054d6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGRhbmNlJTIwcGVyZm9ybWFuY2V8ZW58MXx8fHwxNzYxNTc5Nzg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
//     color: 'from-purple-500 to-indigo-500',
//   },
//   {
//     id: 'singing',
//     title: 'Singing Competition',
//     description: 'Let your voice touch hearts. Showcase your melodious talent in solo and group categories.',
//     icon: Mic,
//     image: 'https://images.unsplash.com/photo-1597169428734-9e8bfb346cb2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaW5naW5nJTIwcGVyZm9ybWFuY2UlMjBzdGFnZXxlbnwxfHx8fDE3NjE1Nzc3MTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
//     color: 'from-orange-500 to-amber-500',
//   },
//   {
//     id: 'mimicry',
//     title: 'Mimicry & Comedy',
//     description: 'Make the audience laugh with your impersonations and comic timing. Show your humorous side.',
//     icon: Camera,
//     image: 'https://images.unsplash.com/photo-1761124885041-5bcb1d60d47c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMGV2ZW50JTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzYxNTc5Nzg1fDA&ixlib=rb-4.1.0&q=80&w=1080',
//     color: 'from-green-500 to-emerald-500',
//   },
//   {
//     id: 'fashion-show',
//     title: 'Fashion Show',
//     description: 'A grand display of traditional and modern fashion. Designers and models unite for a spectacular show.',
//     icon: Shirt,
//     image: 'https://images.unsplash.com/photo-1543728069-a3f97c5a2f32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc2hvdyUyMHJ1bndheXxlbnwxfHx8fDE3NjE1Nzk3ODR8MA&ixlib=rb-4.1.0&q=80&w=1080',
//     color: 'from-fuchsia-500 to-pink-500',
//   },
//   {
//     id: 'orchestra',
//     title: 'Music Orchestra',
//     description: 'Experience the harmony of traditional instruments. A symphony celebrating our musical heritage.',
//     icon: Music,
//     image: 'https://images.unsplash.com/photo-1725822224914-bb20a6b7f099?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmZXN0aXZhbCUyMGNlbGVicmF0aW9uJTIwbGlnaHRzfGVufDF8fHx8MTc2MTU3OTc4NHww&ixlib=rb-4.1.0&q=80&w=1080',
//     color: 'from-blue-500 to-cyan-500',
//   },
// ];

// export function CulturalEvents() {
//   return (
//     <section id="events" className="py-20 bg-gradient-to-b from-orange-50 to-pink-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-4xl sm:text-5xl text-purple-900 mb-4">Cultural Events</h2>
//           <p className="text-gray-600 max-w-2xl mx-auto">
//             Immerse yourself in a vibrant celebration of talent and creativity. Join us for spectacular performances and competitions.
//           </p>
//         </motion.div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {events.map((event, index) => {
//             const Icon = event.icon;
//             return (
//               <motion.div
//                 key={event.id}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.5, delay: index * 0.1 }}
//               >
//                 <Card className="overflow-hidden hover:shadow-2xl transition-shadow duration-300 border-2 border-transparent hover:border-purple-200 h-full">
//                   <div className="relative h-48 overflow-hidden">
//                     <div className={`absolute inset-0 bg-gradient-to-br ${event.color} opacity-90`} />
//                     <img
//                       src={event.image}
//                       alt={event.title}
//                       className="w-full h-full object-cover mix-blend-overlay"
//                     />
//                     <div className="absolute inset-0 flex items-center justify-center">
//                       <motion.div
//                         whileHover={{ scale: 1.2, rotate: 360 }}
//                         transition={{ duration: 0.6 }}
//                       >
//                         <Icon className="h-16 w-16 text-white" />
//                       </motion.div>
//                     </div>
//                   </div>
//                   <CardHeader>
//                     <CardTitle className="text-purple-900">{event.title}</CardTitle>
//                   </CardHeader>
//                   <CardContent>
//                     <CardDescription className="text-gray-700">
//                       {event.description}
//                     </CardDescription>
//                   </CardContent>
//                 </Card>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }




import { motion } from 'motion/react';
import { Music, Sparkles, Camera, Mic, User, Shirt } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

const events = [
  {
    id: 'ramp-walk',
    title: 'Ramp Walk',
    description: 'Showcase your style and confidence on the runway. Express yourself through fashion and grace.',
    link:"https://drive.google.com/uc?export=view&id=1zP3OWwuaeTVZ5rCA2sh_G90iKt0U3xzu",
    icon: User,
    image: 'https://images.unsplash.com/photo-1543728069-a3f97c5a2f32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc2hvdyUyMHJ1bndheXxlbnwxfHx8fDE3NjE1Nzk3ODR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 'dance',
    title: 'Dance Competition',
    description: 'Express yourself through mesmerizing dance performances. Classical, contemporary, and folk forms welcome.',
    icon: Sparkles,
    image: 'https://images.unsplash.com/photo-1661899566773-f65dc6054d6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGRhbmNlJTIwcGVyZm9ybWFuY2V8ZW58MXx8fHwxNzYxNTc5Nzg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'from-purple-500 to-indigo-500',
  },
  {
    id: 'singing',
    title: 'Singing Competition',
    description: 'Let your voice touch hearts. Showcase your melodious talent in solo and group categories.',
    icon: Mic,
    image: 'https://images.unsplash.com/photo-1597169428734-9e8bfb346cb2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaW5naW5nJTIwcGVyZm9ybWFuY2UlMjBzdGFnZXxlbnwxfHx8fDE3NjE1Nzc3MTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'from-orange-500 to-amber-500',
  },
  {
    id: 'mimicry',
    title: 'Mimicry & Comedy',
    description: 'Make the audience laugh with your impersonations and comic timing. Show your humorous side.',
    icon: Camera,
    image: 'https://images.unsplash.com/photo-1761124885041-5bcb1d60d47c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMGV2ZW50JTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzYxNTc5Nzg1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 'fashion-show',
    title: 'Fashion Show',
    description: 'A grand display of traditional and modern fashion. Designers and models unite for a spectacular show.',
    icon: Shirt,
    image: 'https://images.unsplash.com/photo-1543728069-a3f97c5a2f32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc2hvdyUyMHJ1bndheXxlbnwxfHx8fDE3NjE1Nzk3ODR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'from-fuchsia-500 to-pink-500',
  },
  {
    id: 'orchestra',
    title: 'Music Orchestra',
    description: 'Experience the harmony of traditional instruments. A symphony celebrating our musical heritage.',
    icon: Music,
    image: 'https://images.unsplash.com/photo-1725822224914-bb20a6b7f099?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmZXN0aXZhbCUyMGNlbGVicmF0aW9uJTIwbGlnaHRzfGVufDF8fHx8MTc2MTU3OTc4NHww&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'from-blue-500 to-cyan-500',
  },
];

export function CulturalEvents() {
  return (
    <section id="events" className="py-20 bg-gradient-to-b from-orange-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl text-purple-900 mb-4">Cultural Events</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Immerse yourself in a vibrant celebration of talent and creativity. Join us for spectacular performances and competitions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => {
            const Icon = event.icon;
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-shadow duration-300 border-2 border-transparent hover:border-purple-200 h-full">
                  <div className="relative h-48 overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${event.color} opacity-90`} />
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover mix-blend-overlay"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Icon className="h-16 w-16 text-white" />
                      </motion.div>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-purple-900">{event.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-700">
                      {event.description}
                    </CardDescription>

                    {/* ✅ Add "Register Now" link only for Music Orchestra */}
                    {event.id === 'orchestra' && (
                      <a
                        href="https://forms.gle/1PKDZqGBebPfw1cG6"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-4 text-purple-700 font-semibold hover:underline"
                      >
                        Register Now →
                      </a>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
