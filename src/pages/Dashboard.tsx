import { useAuth } from '../context/AuthContext';
import { Navbar } from '../components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { 
  MessageSquare, 
  Users, 
  Search, 
  Bell, 
  Settings,
  Plus,
  Video,
  Mic
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();

  const stats = [
    { label: 'Conversations', value: '12', icon: <MessageSquare className="w-4 h-4" /> },
    { label: 'Online Friends', value: '5', icon: <Users className="w-4 h-4" /> },
    { label: 'Notifications', value: '3', icon: <Bell className="w-4 h-4" /> },
  ];

  const recentChats = [
    { id: '1', name: 'Tech Lagos', type: 'Community', lastMessage: 'Anyone going to the meetup?', time: '10m ago' },
    { id: '2', name: 'Amaka', type: 'Private', lastMessage: 'Sent a voice note', time: '1h ago' },
    { id: '3', name: 'Family Group', type: 'Group', lastMessage: 'Happy Birthday!', time: '2h ago' },
  ];

  return (
    <div className="min-h-screen pt-16 bg-muted/30">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar / Profile Info */}
          <aside className="w-full lg:w-80 space-y-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary text-3xl font-bold mb-4 overflow-hidden">
                    {user?.profilePhoto ? (
                      <img src={user.profilePhoto} alt={user.fullName} className="w-full h-full object-cover" />
                    ) : (
                      user?.fullName.charAt(0)
                    )}
                  </div>
                  <h2 className="text-xl font-bold">{user?.fullName}</h2>
                  <p className="text-sm text-muted-foreground mb-4">@{user?.username}</p>
                  <Link to="/profile">
                    <Button variant="outline" size="sm" className="w-full">Edit Profile</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <nav className="space-y-1">
              <Button variant="ghost" className="w-full justify-start gap-3" asChild>
                <Link to="/chat">
                  <MessageSquare className="w-5 h-5" />
                  Messages
                </Link>
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3" asChild>
                <Link to="/communities">
                  <Users className="w-5 h-5" />
                  Communities
                </Link>
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3" asChild>
                <Link to="/calls">
                  <Video className="w-5 h-5" />
                  Calls
                </Link>
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3" asChild>
                <Link to="/voice-rooms">
                  <Mic className="w-5 h-5" />
                  Voice Rooms
                </Link>
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3" asChild>
                <Link to="/settings">
                  <Settings className="w-5 h-5" />
                  Settings
                </Link>
              </Button>
            </nav>
          </aside>

          {/* Main Content */}
          <div className="flex-1 space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stats.map((stat) => (
                <Card key={stat.label}>
                  <CardContent className="pt-6 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      {stat.icon}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Recent Conversations */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Recent Conversations</CardTitle>
                <Button size="sm" variant="ghost">View All</Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentChats.map((chat) => (
                  <div key={chat.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors cursor-pointer border border-transparent hover:border-border">
                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center font-bold text-muted-foreground">
                      {chat.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold truncate">{chat.name}</h4>
                        <span className="text-xs text-muted-foreground">{chat.time}</span>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{chat.lastMessage}</p>
                    </div>
                  </div>
                ))}
                <Button className="w-full gap-2 mt-4" variant="outline">
                  <Plus className="w-4 h-4" /> Start New Conversation
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-primary text-primary-foreground border-none">
                <CardContent className="pt-6">
                  <h3 className="text-lg font-bold mb-2">Explore Communities</h3>
                  <p className="text-primary-foreground/80 text-sm mb-4">Discover new groups and join discussions in your local area or interests.</p>
                  <Button variant="secondary" size="sm" asChild>
                    <Link to="/communities">Explore Now</Link>
                  </Button>
                </CardContent>
              </Card>
              <Card className="bg-accent text-accent-foreground border-none">
                <CardContent className="pt-6">
                  <h3 className="text-lg font-bold mb-2">Host a Voice Room</h3>
                  <p className="text-accent-foreground/80 text-sm mb-4">Start a live voice room and invite your friends to talk in real-time.</p>
                  <Button variant="outline" size="sm" className="bg-background/20 border-accent-foreground/20 hover:bg-background/30" asChild>
                    <Link to="/voice-rooms">Start Room</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
