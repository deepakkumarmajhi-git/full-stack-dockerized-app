import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Bell, Calendar, Clock, MapPin, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

interface Announcement {
  id: string;
  title: string;
  description: string;
  type: 'important' | 'schedule' | 'rule' | 'update';
  date?: string;
  time?: string;
  location?: string;
}

export function Announcements() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch data from backend
  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/announcements');
        if (res.ok) {
          const data = await res.json();
          setAnnouncements(data);
        } else {
          console.error('Failed to fetch announcements');
        }
      } catch (error) {
        console.error('Error connecting to server', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, []);

  const getIcon = (type: string) => {
    switch (type) {
      case 'important':
        return AlertCircle;
      case 'schedule':
        return Calendar;
      case 'rule':
        return Bell;
      default:
        return Bell;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'important':
        return 'from-red-500 to-orange-500';
      case 'schedule':
        return 'from-blue-500 to-cyan-500';
      case 'rule':
        return 'from-purple-500 to-pink-500';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  if (loading) {
    return <p className="text-center py-10 text-gray-600">Loading announcements...</p>;
  }

  return (
    <section id="announcements" className="py-20 bg-gradient-to-b from-pink-50 to-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl text-purple-900 mb-4">Announcement Centre</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest news, schedules, and important information
          </p>
        </motion.div>

        {/* Important Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Alert className="bg-gradient-to-r from-orange-100 to-red-100 border-2 border-orange-300">
            <Bell className="h-5 w-5 text-orange-600" />
            <AlertTitle className="text-orange-900">Latest Update</AlertTitle>
            <AlertDescription className="text-orange-800">
              Registration for all events is now open! Don't miss the early bird discount ending on November 1st, 2025.
            </AlertDescription>
          </Alert>
        </motion.div>

        {/* Announcements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {announcements.map((announcement, index) => {
            const Icon = getIcon(announcement.type);
            const colorClass = getColor(announcement.type);
            
            return (
              <motion.div
                key={announcement.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="hover:shadow-xl transition-shadow duration-300 h-full border-2 border-purple-200">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${colorClass} flex items-center justify-center flex-shrink-0`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-purple-900">{announcement.title}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="text-gray-700">
                      {announcement.description}
                    </CardDescription>
                    
                    {(announcement.date || announcement.time || announcement.location) && (
                      <div className="space-y-2 pt-4 border-t border-purple-100">
                        {announcement.date && (
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Calendar className="h-4 w-4 text-purple-500" />
                            <span>{announcement.date}</span>
                          </div>
                        )}
                        {announcement.time && (
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Clock className="h-4 w-4 text-purple-500" />
                            <span>{announcement.time}</span>
                          </div>
                        )}
                        {announcement.location && (
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <MapPin className="h-4 w-4 text-purple-500" />
                            <span>{announcement.location}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Rules & Guidelines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 bg-white rounded-2xl p-8 shadow-lg border-2 border-purple-200"
        >
          <h3 className="text-2xl text-purple-900 mb-6 text-center">General Rules & Instructions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-lg text-purple-900 mb-3">For Participants</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-2 text-purple-500">•</span>
                  <span>Registration is mandatory for all events</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-purple-500">•</span>
                  <span>Arrive 30 minutes before your scheduled event</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-purple-500">•</span>
                  <span>Carry a valid ID proof and registration confirmation</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-purple-500">•</span>
                  <span>Performance time limits will be strictly enforced</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-purple-500">•</span>
                  <span>Original compositions are highly encouraged</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg text-purple-900 mb-3">For Visitors</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-2 text-purple-500">•</span>
                  <span>Entry is free for all visitors</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-purple-500">•</span>
                  <span>Please maintain decorum during performances</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-purple-500">•</span>
                  <span>Photography is allowed but flash is prohibited during shows</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-purple-500">•</span>
                  <span>Food and beverages available at designated areas only</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-purple-500">•</span>
                  <span>Follow all COVID-19 safety protocols</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
