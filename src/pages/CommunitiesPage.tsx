import { useState, useEffect } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { storage } from '../lib/storage';
import { PublicRoom } from '../types/database';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { 
  Search, 
  Users, 
  TrendingUp, 
  Globe, 
  ArrowRight,
  Plus
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function CommunitiesPage() {
  const [rooms, setRooms] = useState<PublicRoom[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const allRooms = storage.get<PublicRoom[]>('naija_connect_public_rooms', []);
    setRooms(allRooms);
  }, []);

  const filteredRooms = rooms.filter(room => 
    room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    room.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-16 bg-muted/30 pb-20">
      <Navbar />
      
      <header className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="text-3xl lg:text-5xl font-bold mb-4">Discover Communities</h1>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Join thousands of Nigerians in discussions about tech, entertainment, business, and more.
            </p>
            <div className="relative max-w-md">
              <Input 
                placeholder="Search for communities..." 
                className="bg-white text-black pl-10 h-12"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 -mt-8">
        {/* Categories / Tags */}
        <div className="flex flex-wrap gap-2 mb-12 overflow-x-auto pb-4 no-scrollbar">
          {['All', 'Tech', 'Music', 'Business', 'Sports', 'Food', 'Gaming', 'Lagos', 'Abuja'].map((tag) => (
            <Button key={tag} variant={tag === 'All' ? 'default' : 'secondary'} size="sm" className="rounded-full px-6">
              {tag}
            </Button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Create New Card */}
          <Card className="border-dashed border-2 bg-transparent flex flex-col items-center justify-center p-8 text-center hover:bg-white/50 transition-colors cursor-pointer group">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
              <Plus className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Create Community</h3>
            <p className="text-muted-foreground text-sm">Start your own public space and build a following.</p>
          </Card>

          {filteredRooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow flex flex-col h-full">
                <div className="h-40 relative">
                  <img 
                    src={room.coverImage || 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=400&fit=crop'} 
                    alt={room.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-white/20 backdrop-blur-md text-white border-none">
                      {room.visibility.toUpperCase()}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{room.name}</span>
                    <span className="text-xs font-normal text-muted-foreground flex items-center gap-1">
                      <Users className="w-3 h-3" /> {room.memberCount.toLocaleString()}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {room.description || 'No description provided.'}
                  </p>
                </CardContent>
                <CardFooter className="pt-0">
                  <Button className="w-full gap-2">
                    Join Community <ArrowRight className="w-4 h-4" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredRooms.length === 0 && (
          <div className="py-20 text-center">
            <Globe className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-20" />
            <h2 className="text-2xl font-bold mb-2">No communities found</h2>
            <p className="text-muted-foreground">Try a different search term or browse categories.</p>
          </div>
        )}

        {/* Trending Section */}
        <section className="mt-24">
          <div className="flex items-center gap-2 mb-8">
            <TrendingUp className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold">Trending Discussions</h2>
          </div>
          <div className="grid gap-4">
            {[
              { title: 'The future of Fintech in Nigeria 2024', replies: 120, room: 'Tech Lagos' },
              { title: 'Best Jollof Rice in Abuja? Megathread', replies: 85, room: 'Foodies NG' },
              { title: 'Super Eagles performance last night', replies: 240, room: 'Sports Arena' },
            ].map((topic, i) => (
              <Card key={i} className="hover:bg-muted/50 transition-colors cursor-pointer">
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold mb-1">{topic.title}</h4>
                    <p className="text-xs text-muted-foreground">in <span className="text-primary font-medium">#{topic.room}</span></p>
                  </div>
                  <Badge variant="secondary">{topic.replies} replies</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
