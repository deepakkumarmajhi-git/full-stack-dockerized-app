import { motion } from 'motion/react';
import { UtensilsCrossed, IceCream, Coffee, Flame } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

const foodStalls = [
  {
    name: 'Traditional Delights',
    description: 'Experience authentic regional cuisines from across India. From North to South, taste the diversity.',
    icon: UtensilsCrossed,
    color: 'from-orange-500 to-red-500',
  },
  {
    name: 'Street Food Corner',
    description: 'Relive the magic of Indian street food. Chaat, Pani Puri, Vada Pav, and much more.',
    icon: Flame,
    color: 'from-yellow-500 to-orange-500',
  },
  {
    name: 'Dessert Paradise',
    description: 'Indulge in traditional sweets and modern desserts. A sweet ending to your culinary journey.',
    icon: IceCream,
    color: 'from-pink-500 to-rose-500',
  },
  {
    name: 'Beverage Station',
    description: 'Refresh yourself with traditional drinks, mocktails, and regional specialties.',
    icon: Coffee,
    color: 'from-blue-500 to-cyan-500',
  },
];

export function FoodFest() {
  return (
    <section id="food" className="py-20 bg-gradient-to-b from-pink-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl text-purple-900 mb-4">Food Fest</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Embark on a gastronomic journey through India's rich culinary heritage. Savor the flavors of tradition and innovation.
          </p>
        </motion.div>

        {/* Hero Food Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 rounded-3xl overflow-hidden shadow-2xl"
        >
          <div className="relative h-96">
            <img
              src="https://images.unsplash.com/photo-1635842975205-d6c2f1c0e1fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmb29kJTIwZmVzdGl2YWx8ZW58MXx8fHwxNzYxNTc5Nzg0fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Food Festival"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end">
              <div className="p-8 text-white">
                <h3 className="text-3xl mb-2">A Feast for All Senses</h3>
                <p className="text-lg opacity-90">Experience the best of Indian cuisine in one place</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Food Stall Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {foodStalls.map((stall, index) => {
            const Icon = stall.icon;
            return (
              <motion.div
                key={stall.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="hover:shadow-xl transition-shadow duration-300 h-full border-2 border-purple-100">
                  <CardHeader>
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${stall.color} flex items-center justify-center mb-4 mx-auto`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-center text-purple-900">{stall.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center text-gray-700">
                      {stall.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Attraction Points */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-orange-100 to-pink-100 rounded-2xl p-8 border-2 border-orange-200"
        >
          <h3 className="text-2xl text-purple-900 mb-6 text-center">Special Attractions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-2">👨‍🍳</div>
              <h4 className="text-lg text-purple-900 mb-2">Live Cooking Demonstrations</h4>
              <p className="text-gray-700">Watch master chefs prepare traditional dishes</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">🎪</div>
              <h4 className="text-lg text-purple-900 mb-2">Food Court Seating</h4>
              <p className="text-gray-700">Comfortable dining area with cultural ambiance</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">🎁</div>
              <h4 className="text-lg text-purple-900 mb-2">Take-Home Packages</h4>
              <p className="text-gray-700">Special packages to take the flavors home</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
