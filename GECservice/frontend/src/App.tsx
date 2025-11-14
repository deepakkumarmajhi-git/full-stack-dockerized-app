import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CulturalEvents } from './components/CulturalEvents';
import { FoodFest } from './components/FoodFest';
import { AboutUs } from './components/AboutUs';
import { Gallery } from './components/Gallery';
import { Announcements } from './components/Announcements';
import { Results } from './components/Results';
import { Footer } from './components/Footer';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';
// import AnnouncementTicker from "./components/AnnouncementTicker";

function App() {
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  // Mock data - in production, this would come from a database
  const [announcements, setAnnouncements] = useState([
    {
      id: '1',
      title: 'Opening Ceremony',
      description: 'Join us for the grand opening ceremony featuring cultural performances and lighting of the ceremonial lamp.',
      type: 'schedule' as const,
      date: 'November 15, 2025',
      time: '6:00 PM',
      location: 'Main Stage, Cultural Complex',
    },
    {
      id: '2',
      title: 'Dance Competition Schedule',
      description: 'Preliminary rounds start at 10 AM. Participants must report 30 minutes prior to their slot.',
      type: 'schedule' as const,
      date: 'November 16, 2025',
      time: '10:00 AM onwards',
      location: 'Performance Hall A',
    },
    {
      id: '3',
      title: 'Participant Registration',
      description: 'Last date for event registration has been extended to November 10, 2025. Register now!',
      type: 'important' as const,
      date: 'Extended till Nov 10',
    },
    {
      id: '4',
      title: 'Food Stall Guidelines',
      description: 'All food vendors must maintain hygiene standards. Health certificates will be verified on-site.',
      type: 'rule' as const,
    },
    {
      id: '5',
      title: 'Parking Information',
      description: 'Free parking available at the venue. Please use Gate 2 entrance for parking access.',
      type: 'update' as const,
      location: 'Cultural Complex Gate 2',
    },
    {
      id: '6',
      title: 'Fashion Show Auditions',
      description: 'Walk-in auditions for the grand fashion show. Bring your portfolio and be ready to showcase your talent.',
      type: 'schedule' as const,
      date: 'November 14, 2025',
      time: '2:00 PM - 6:00 PM',
      location: 'Auditorium B',
    },
  ]);

  const [results, setResults] = useState([
    { name: 'Priya Sharma', event: 'Classical Dance', position: 1, score: '98/100' },
    { name: 'Rahul Verma', event: 'Classical Dance', position: 2, score: '95/100' },
    { name: 'Ananya Singh', event: 'Classical Dance', position: 3, score: '92/100' },
    { name: 'Arjun Patel', event: 'Singing Competition', position: 1, score: '96/100' },
    { name: 'Meera Joshi', event: 'Singing Competition', position: 2, score: '94/100' },
    { name: 'Vikram Kumar', event: 'Singing Competition', position: 3, score: '91/100' },
    { name: 'Sneha Reddy', event: 'Fashion Show', position: 1, score: '99/100' },
    { name: 'Rohan Malhotra', event: 'Fashion Show', position: 2, score: '97/100' },
    { name: 'Kavya Nair', event: 'Fashion Show', position: 3, score: '95/100' },
  ]);

  const [galleryData, setGalleryData] = useState({
    current: [
      'https://images.unsplash.com/photo-1725822224914-bb20a6b7f099?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmZXN0aXZhbCUyMGNlbGVicmF0aW9uJTIwbGlnaHRzfGVufDF8fHx8MTc2MTU3OTc4NHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1661899566773-f65dc6054d6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGRhbmNlJTIwcGVyZm9ybWFuY2V8ZW58MXx8fHwxNzYxNTc5Nzg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1597169428734-9e8bfb346cb2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaW5naW5nJTIwcGVyZm9ybWFuY2UlMjBzdGFnZXxlbnwxfHx8fDE3NjE1Nzc3MTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1543728069-a3f97c5a2f32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc2hvdyUyMHJ1bndheXxlbnwxfHx8fDE3NjE1Nzk3ODR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1635842975205-d6c2f1c0e1fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmb29kJTIwZmVzdGl2YWx8ZW58MXx8fHwxNzYxNTc5Nzg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1761124885041-5bcb1d60d47c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMGV2ZW50JTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzYxNTc5Nzg1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    previous: [
      'https://images.unsplash.com/photo-1725822224914-bb20a6b7f099?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmZXN0aXZhbCUyMGNlbGVicmF0aW9uJTIwbGlnaHRzfGVufDF8fHx8MTc2MTU3OTc4NHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1761124885041-5bcb1d60d47c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMGV2ZW50JTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzYxNTc5Nzg1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1661899566773-f65dc6054d6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGRhbmNlJTIwcGVyZm9ybWFuY2V8ZW58MXx8fHwxNzYxNTc5Nzg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1543728069-a3f97c5a2f32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc2hvdyUyMHJ1bndheXxlbnwxfHx8fDE3NjE1Nzk3ODR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1597169428734-9e8bfb346cb2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaW5naW5nJTIwcGVyZm9ybWFuY2UlMjBzdGFnZXxlbnwxfHx8fDE3NjE1Nzc3MTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1635842975205-d6c2f1c0e1fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmb29kJTIwZmVzdGl2YWx8ZW58MXx8fHwxNzYxNTc5Nzg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  });

  const handleAdminLogin = (email: string, password: string) => {
    // Demo credentials - in production, use proper authentication
    if (email === 'admin@sharatutsav.com' && password === 'admin123') {
      setIsAdminLoggedIn(true);
      setIsAdminLoginOpen(false);
      toast.success('Welcome to Admin Dashboard!');
    } else {
      toast.error('Invalid credentials');
    }
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    toast.success('Logged out successfully');
  };

  const handleAddAnnouncement = (announcement: any) => {
    setAnnouncements([announcement, ...announcements]);
  };

  const handleDeleteAnnouncement = (id: string) => {
    setAnnouncements(announcements.filter((a) => a.id !== id));
  };

  const handleAddResult = (result: any) => {
    setResults([...results, result]);
  };

  const handleDeleteResult = (id: string) => {
    setResults(results.filter((r) => `${r.event}-${r.position}` !== id));
  };

  const handleAddGalleryImage = (year: 'current' | 'previous', url: string) => {
    setGalleryData({
      ...galleryData,
      [year]: [...galleryData[year], url],
    });
  };

  const handleDeleteGalleryImage = (year: 'current' | 'previous', index: number) => {
    setGalleryData({
      ...galleryData,
      [year]: galleryData[year].filter((_, i) => i !== index),
    });
  };

  // Show admin dashboard if logged in
  if (isAdminLoggedIn) {
    return (
      <>
        <AdminDashboard
          onLogout={handleAdminLogout}
          announcements={announcements}
          onAddAnnouncement={handleAddAnnouncement}
          onDeleteAnnouncement={handleDeleteAnnouncement}
          results={results}
          onAddResult={handleAddResult}
          onDeleteResult={handleDeleteResult}
          galleryData={galleryData}
          onAddGalleryImage={handleAddGalleryImage}
          onDeleteGalleryImage={handleDeleteGalleryImage}
        />
        <Toaster richColors position="top-right" />
      </>
    );
  }

  // Show public website
  return (
    <div className="min-h-screen">
      <Navbar onAdminLogin={() => setIsAdminLoginOpen(true)} />
      <Hero />
      <CulturalEvents />
      <FoodFest />
      <AboutUs />
      <Gallery galleryData={galleryData} />
      <Announcements announcements={announcements} />
      <Results results={results} />
      {/* <AnnouncementTicker /> */}
      <Footer />
      
      <AdminLogin
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onLogin={handleAdminLogin}
      />
      
      <Toaster richColors position="top-right" />
    </div>
  );
}

export default App;
