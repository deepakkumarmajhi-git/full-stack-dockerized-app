import { useState } from 'react';
import { motion } from 'motion/react';
import axios from 'axios';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { LogOut, Plus, Trash2, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface AdminDashboardProps {
  onLogout: () => void;
  announcements: any[];
  onAddAnnouncement: (announcement: any) => void;
  onDeleteAnnouncement: (id: string) => void;
  results: any[];
  onAddResult: (result: any) => void;
  onDeleteResult: (id: string) => void;
  galleryData: { current: string[]; previous: string[] };
  onAddGalleryImage: (year: 'current' | 'previous', url: string) => void;
  onDeleteGalleryImage: (year: 'current' | 'previous', index: number) => void;
}

export function AdminDashboard({
  onLogout,
  announcements,
  onAddAnnouncement,
  onDeleteAnnouncement,
  results,
  onAddResult,
  onDeleteResult,
  galleryData,
  onAddGalleryImage,
  onDeleteGalleryImage,
}: AdminDashboardProps) {
  // Announcement form state
  const [announcementForm, setAnnouncementForm] = useState({
    title: '',
    description: '',
    type: 'update' as 'important' | 'schedule' | 'rule' | 'update',
    date: '',
    time: '',
    location: '',
  });

  // Result form state
  const [resultForm, setResultForm] = useState({
    name: '',
    event: '',
    position: 1,
    score: '',
  });

  // Gallery form state
  const [galleryForm, setGalleryForm] = useState({
    url: '',
    year: 'current' as 'current' | 'previous',
  });

 const handleAddAnnouncement = async (e) => {
  e.preventDefault();
  if (!announcementForm.title || !announcementForm.description) {
    toast.error('Please fill in required fields');
    return;
  }

  try {
    const res = await fetch('http://localhost:5000/api/announcements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(announcementForm),
    });
    const data = await res.json();
    onAddAnnouncement(data);
    setAnnouncementForm({
      title: '',
      description: '',
      type: 'update',
      date: '',
      time: '',
      location: '',
    });
    toast.success('Announcement added successfully!');
  } catch (error) {
    toast.error('Failed to save announcement');
  }
};

const handleAddResult = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!resultForm.name || !resultForm.event) {
    toast.error("Please fill in required fields");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/results", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        participantName: resultForm.name, // ✅ Updated here
        event: resultForm.event,
        position: Number(resultForm.position),
        score: resultForm.score,
      }),
    });

    if (res.ok) {
      toast.success("Result added successfully!");
      setResultForm({ name: "", event: "", position: 1, score: "" });
    } else {
      toast.error("Failed to add result");
    }
  } catch (error) {
    console.error(error);
    toast.error("Something went wrong!");
  }
};

const handleAddGalleryImage = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!galleryForm.url) {
    toast.error("Please enter an image URL");
    return;
  }

  try {
    const currentYear = new Date().getFullYear();
    const yearValue =
      galleryForm.year === "current"
        ? currentYear
        : galleryForm.year === "previous"
        ? currentYear - 1
        : Number(galleryForm.year);

    const res = await fetch("http://localhost:5000/api/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: galleryForm.url,
        year: yearValue,
      }),
    });

    if (res.ok) {
      const newImage = await res.json();
      onAddGalleryImage(galleryForm.year, newImage.url);
      toast.success("Image added to gallery!");
      setGalleryForm({ url: "", year: "current" });
    } else {
      toast.error("Failed to upload image");
    }
  } catch (error) {
    console.error(error);
    toast.error("Error connecting to server");
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-lg p-6 mb-8"
        >
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl text-purple-900">Admin Dashboard</h1>
              <p className="text-gray-600 mt-1">Manage Sharat Utsav content</p>
            </div>
            <Button
              onClick={onLogout}
              variant="outline"
              className="border-purple-300 text-purple-700 hover:bg-purple-50"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </motion.div>

        {/* Dashboard Tabs */}
        <Tabs defaultValue="announcements" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="announcements">Announcements</TabsTrigger>
            <TabsTrigger value="results">Results</TabsTrigger>
            <TabsTrigger value="gallery">Gallery</TabsTrigger>
          </TabsList>

          {/* Announcements Tab */}
          <TabsContent value="announcements">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Add Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Add New Announcement
                  </CardTitle>
                  <CardDescription>Create announcements, schedules, and updates</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddAnnouncement} className="space-y-4">
                    <div>
                      <Label htmlFor="ann-title">Title *</Label>
                      <Input
                        id="ann-title"
                        value={announcementForm.title}
                        onChange={(e) => setAnnouncementForm({ ...announcementForm, title: e.target.value })}
                        placeholder="Announcement title"
                      />
                    </div>
                    <div>
                      <Label htmlFor="ann-desc">Description *</Label>
                      <Textarea
                        id="ann-desc"
                        value={announcementForm.description}
                        onChange={(e) => setAnnouncementForm({ ...announcementForm, description: e.target.value })}
                        placeholder="Announcement details"
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="ann-type">Type</Label>
                      <Select
                        value={announcementForm.type}
                        onValueChange={(value: any) => setAnnouncementForm({ ...announcementForm, type: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="important">Important</SelectItem>
                          <SelectItem value="schedule">Schedule</SelectItem>
                          <SelectItem value="rule">Rule</SelectItem>
                          <SelectItem value="update">Update</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="ann-date">Date</Label>
                        <Input
                          id="ann-date"
                          value={announcementForm.date}
                          onChange={(e) => setAnnouncementForm({ ...announcementForm, date: e.target.value })}
                          placeholder="e.g., Nov 15, 2025"
                        />
                      </div>
                      <div>
                        <Label htmlFor="ann-time">Time</Label>
                        <Input
                          id="ann-time"
                          value={announcementForm.time}
                          onChange={(e) => setAnnouncementForm({ ...announcementForm, time: e.target.value })}
                          placeholder="e.g., 6:00 PM"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="ann-location">Location</Label>
                      <Input
                        id="ann-location"
                        value={announcementForm.location}
                        onChange={(e) => setAnnouncementForm({ ...announcementForm, location: e.target.value })}
                        placeholder="Event location"
                      />
                    </div>
                    <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700">
                      Add Announcement
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* List */}
              <Card>
                <CardHeader>
                  <CardTitle>Current Announcements</CardTitle>
                  <CardDescription>Manage existing announcements</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 max-h-[600px] overflow-y-auto">
                    {announcements.length === 0 ? (
                      <p className="text-gray-500 text-center py-8">No announcements yet</p>
                    ) : (
                      announcements.map((announcement) => (
                        <div key={announcement.id} className="border rounded-lg p-4 bg-gray-50">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <h4 className="text-purple-900">{announcement.title}</h4>
                              <p className="text-sm text-gray-600 mt-1">{announcement.description}</p>
                              <div className="flex gap-2 mt-2">
                                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                                  {announcement.type}
                                </span>
                              </div>
                            </div>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                onDeleteAnnouncement(announcement.id);
                                toast.success('Announcement deleted');
                              }}
                            >
                              <Trash2 className="h-4 w-4 text-red-600" />
                            </Button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Results Tab */}
          <TabsContent value="results">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Add Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Add Result
                  </CardTitle>
                  <CardDescription>Add competition results and winners</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddResult} className="space-y-4">
                    <div>
                      <Label htmlFor="res-name">Participant Name *</Label>
                      <Input
                        id="res-name"
                        value={resultForm.name}
                        onChange={(e) => setResultForm({ ...resultForm, name: e.target.value })}
                        placeholder="Winner's name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="res-event">Event *</Label>
                      <Input
                        id="res-event"
                        value={resultForm.event}
                        onChange={(e) => setResultForm({ ...resultForm, event: e.target.value })}
                        placeholder="e.g., Dance Competition"
                      />
                    </div>
                    <div>
                      <Label htmlFor="res-position">Position</Label>
                      <Select
                        value={resultForm.position.toString()}
                        onValueChange={(value) => setResultForm({ ...resultForm, position: Number(value) })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1st Place</SelectItem>
                          <SelectItem value="2">2nd Place</SelectItem>
                          <SelectItem value="3">3rd Place</SelectItem>
                          <SelectItem value="4">4th Place</SelectItem>
                          <SelectItem value="5">5th Place</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="res-score">Score/Points</Label>
                      <Input
                        id="res-score"
                        value={resultForm.score}
                        onChange={(e) => setResultForm({ ...resultForm, score: e.target.value })}
                        placeholder="e.g., 95/100"
                      />
                    </div>
                    <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700">
                      Add Result
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* List */}
              <Card>
                <CardHeader>
                  <CardTitle>Current Results</CardTitle>
                  <CardDescription>Manage competition results</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="max-h-[600px] overflow-y-auto">
                    {results.length === 0 ? (
                      <p className="text-gray-500 text-center py-8">No results yet</p>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Position</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Event</TableHead>
                            <TableHead></TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {results.map((result, index) => (
                            <TableRow key={index}>
                              <TableCell>{result.position}</TableCell>
                              <TableCell>{result.name}</TableCell>
                              <TableCell>{result.event}</TableCell>
                              <TableCell>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => {
                                    onDeleteResult(`${result.event}-${result.position}`);
                                    toast.success('Result deleted');
                                  }}
                                >
                                  <Trash2 className="h-4 w-4 text-red-600" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Gallery Tab */}
          <TabsContent value="gallery">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Add Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ImageIcon className="h-5 w-5" />
                    Add Gallery Image
                  </CardTitle>
                  <CardDescription>Add images to current or previous year galleries</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddGalleryImage} className="space-y-4">
                    <div>
                      <Label htmlFor="gal-url">Image URL *</Label>
                      <Input
                        id="gal-url"
                        value={galleryForm.url}
                        onChange={(e) => setGalleryForm({ ...galleryForm, url: e.target.value })}
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>
                    <div>
                      <Label htmlFor="gal-year">Year</Label>
                      <Select
                        value={galleryForm.year}
                        onValueChange={(value: any) => setGalleryForm({ ...galleryForm, year: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="current">Current Year (2025)</SelectItem>
                          <SelectItem value="previous">Previous Years</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700">
                      Add Image
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Gallery Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Gallery Statistics</CardTitle>
                  <CardDescription>Current gallery images</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4 bg-purple-50">
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="text-purple-900">Current Year (2025)</h4>
                          <p className="text-sm text-gray-600 mt-1">{galleryData.current.length} images</p>
                        </div>
                      </div>
                    </div>
                    <div className="border rounded-lg p-4 bg-pink-50">
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="text-pink-900">Previous Years</h4>
                          <p className="text-sm text-gray-600 mt-1">{galleryData.previous.length} images</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
