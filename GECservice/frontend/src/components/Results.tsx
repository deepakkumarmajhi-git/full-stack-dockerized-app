import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, Medal, Award, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';

interface Winner {
  position: number;
   participantName: string;
  event: string;
  score?: string;
}

export function Results() {
  const [results, setResults] = useState<Winner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/results');
        const data = await res.json();
        setResults(data);
      } catch (error) {
        console.error('❌ Error fetching results:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []);

  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Trophy className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <Award className="h-6 w-6 text-orange-600" />;
      default:
        return <Star className="h-6 w-6 text-purple-500" />;
    }
  };

  const getPositionColor = (position: number) => {
    switch (position) {
      case 1:
        return 'from-yellow-400 to-yellow-600';
      case 2:
        return 'from-gray-300 to-gray-500';
      case 3:
        return 'from-orange-400 to-orange-600';
      default:
        return 'from-purple-400 to-purple-600';
    }
  };

  const getPositionBg = (position: number) => {
    switch (position) {
      case 1:
        return 'bg-yellow-50 border-yellow-200';
      case 2:
        return 'bg-gray-50 border-gray-200';
      case 3:
        return 'bg-orange-50 border-orange-200';
      default:
        return 'bg-purple-50 border-purple-200';
    }
  };

  // Group results by event
  const resultsByEvent = results.reduce((acc, result) => {
    if (!acc[result.event]) {
      acc[result.event] = [];
    }
    acc[result.event].push(result);
    return acc;
  }, {} as Record<string, Winner[]>);

  if (loading) {
    return (
      <section id="results" className="py-20 text-center">
        <p className="text-gray-500 text-lg">Loading results...</p>
      </section>
    );
  }

  return (
    <section id="results" className="py-20 bg-gradient-to-b from-purple-100 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl text-purple-900 mb-4">Results & Winners</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Celebrating the incredible talent and achievements of our participants
          </p>
        </motion.div>

        {/* Top 3 Winners Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Second Place */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="md:order-1 order-2"
            >
              <Card className="text-center border-4 border-gray-300 shadow-xl h-full">
                <CardHeader className="pb-4">
                  <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${getPositionColor(2)} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <Medal className="h-10 w-10 text-white" />
                  </div>
                  <CardTitle className="text-2xl text-gray-700">2nd Place</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl mb-2">🥈</div>
                  <p className="text-gray-600">Silver Medalist</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* First Place */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="md:order-2 order-1"
            >
              <Card className="text-center border-4 border-yellow-400 shadow-2xl h-full md:scale-110 md:mt-0 mt-4">
                <CardHeader className="pb-4">
                  <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${getPositionColor(1)} flex items-center justify-center mx-auto mb-4 shadow-xl`}>
                    <Trophy className="h-12 w-12 text-white" />
                  </div>
                  <CardTitle className="text-3xl text-yellow-700">1st Place</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-5xl mb-2">🏆</div>
                  <p className="text-gray-600">Champion</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Third Place */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="md:order-3 order-3"
            >
              <Card className="text-center border-4 border-orange-400 shadow-xl h-full">
                <CardHeader className="pb-4">
                  <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${getPositionColor(3)} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <Award className="h-10 w-10 text-white" />
                  </div>
                  <CardTitle className="text-2xl text-orange-700">3rd Place</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl mb-2">🥉</div>
                  <p className="text-gray-600">Bronze Medalist</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>

        {/* Results by Event */}
        <div className="space-y-8">
          {Object.entries(resultsByEvent).map(([event, winners], index) => (
            <motion.div
              key={event}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="border-2 border-purple-200 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-purple-100 to-pink-100">
                  <CardTitle className="text-2xl text-purple-900">{event}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-24">Position</TableHead>
                        <TableHead>Participant Name</TableHead>
                        <TableHead className="text-right">Score/Points</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {winners
                        .sort((a, b) => a.position - b.position)
                          .map((winner) => (
                          <TableRow key={`${winner.event}-${winner.position}`} className={getPositionBg(winner.position)}>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                {getPositionIcon(winner.position)}
                                <span className="font-medium">{winner.position}</span>
                              </div>
                            </TableCell>
                            <TableCell className="font-medium">{winner.participantName}</TableCell>
                            <TableCell className="text-right">{winner.score || 'N/A'}</TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {results.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center py-12"
          >
            <Trophy className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">Results will be announced after the events conclude.</p>
            <p className="text-gray-500 mt-2">Stay tuned for updates!</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

