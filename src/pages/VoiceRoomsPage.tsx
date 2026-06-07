import { useState } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { 
  Mic, 
  Users, 
  MoreVertical, 
  Plus, 
  Search,
  Volume2,
  Lock,
  MessageSquare
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function VoiceRoomsPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'live' | 'upcoming'>('all');

  const rooms = [
    {
      id: '1',
      title: 'Naija Tech Founders: Raising Seed',
      host: 'Tunde Afolayan',
      participants: 124,
      speakers: ['Tunde', 'Ifeoma', 'Kunle'],
      isLive: true,
      category: 'Tech'
    },
    {
      id: '2',
      title: 'Afrobeats Review: New Burna Boy?',
      host: 'DJ Spinal',
      participants: 850,
      speakers: ['DJ Spinal', 'Aisha', 'Femi'],
      isLive: true,
      category: 'Music'
    },
    {
      id: '3',
      title: 'Real Estate Opportunities in Lekki',
      host: 'Barrister Jane',
      participants: 45,
      speakers: ['Jane', 'Obi'],
      isLive: false,
      startTime: 'Tomorrow, 7 PM',
      category: 'Business'
    }
  ];

  return (
    <div className="min-h-screen pt-16 bg-muted/30 pb-20">
      <Navbar />
      
      <header className="bg-background border-b py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Voice Rooms</h1>
            <p className="text-muted-foreground">Live audio conversations you can drop into anytime.</p>
          </div>
          <Button className="gap-2 rounded-full h-12 px-6">
            <Plus className="w-5 h-5" /> Start a Room
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant={activeTab === 'all' ? 'default' : 'ghost'} 
            onClick={() => setActiveTab('all')}
            className="rounded-full"
          >
            All Rooms
          </Button>
          <Button 
            variant={activeTab === 'live' ? 'default' : 'ghost'} 
            onClick={() => setActiveTab('live')}
            className="rounded-full gap-2"
          >
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" /> Live Now
          </Button>
          <Button 
            variant={activeTab === 'upcoming' ? 'default' : 'ghost'} 
            onClick={() => setActiveTab('upcoming')}
            className="rounded-full"
          >
            Upcoming
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room) => (
            <motion.div
              key={room.id}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow border-none shadow-md">
                <CardHeader className="pb-2 flex flex-row items-start justify-between">
                  <div className="space-y-1">
                    <Badge variant={room.isLive ? "destructive" : "secondary"} className="mb-2">
                      {room.isLive ? 'LIVE' : 'UPCOMING'}
                    </Badge>
                    <CardTitle className="text-xl line-clamp-2 leading-snug">{room.title}</CardTitle>
                  </div>
                  <Button variant="ghost" size="icon"><MoreVertical className="w-5 h-5" /></Button>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {room.speakers.map((s, i) => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-muted flex items-center justify-center text-[10px] font-bold">
                          {s.charAt(0)}
                        </div>
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground font-medium">
                      {room.speakers.join(', ')} speaking
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4 text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Users className="w-4 h-4" /> {room.participants}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Mic className="w-4 h-4" /> {room.speakers.length}
                      </span>
                    </div>
                    {!room.isLive && (
                      <span className="text-primary font-bold">{room.startTime}</span>
                    )}
                  </div>
                </CardContent>
                <div className="p-4 pt-0">
                  <Button className="w-full gap-2 rounded-xl h-11" variant={room.isLive ? "default" : "outline"}>
                    {room.isLive ? (
                      <><Volume2 className="w-4 h-4" /> Join Room</>
                    ) : (
                      'Set Reminder'
                    )}
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
