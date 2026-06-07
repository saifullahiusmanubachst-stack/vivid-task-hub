import { Navbar } from '../components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { 
  Users, 
  MessageSquare, 
  TrendingUp, 
  AlertTriangle,
  UserPlus,
  Shield,
  Activity,
  BarChart3
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Users', value: '45,231', icon: <Users className="w-5 h-5" />, trend: '+12% this week' },
    { label: 'Active Today', value: '12,405', icon: <Activity className="w-5 h-5" />, trend: '+5% today' },
    { label: 'Messages Sent', value: '892,102', icon: <MessageSquare className="w-5 h-5" />, trend: '+18% this month' },
    { label: 'Reports', value: '24', icon: <AlertTriangle className="w-5 h-5" />, trend: '-2% vs last week' },
  ];

  const data = [
    { name: 'Mon', users: 4000, messages: 24000 },
    { name: 'Tue', users: 3000, messages: 13980 },
    { name: 'Wed', users: 2000, messages: 98000 },
    { name: 'Thu', users: 2780, messages: 39080 },
    { name: 'Fri', users: 1890, messages: 48000 },
    { name: 'Sat', users: 2390, messages: 38000 },
    { name: 'Sun', users: 3490, messages: 43000 },
  ];

  const recentUsers = [
    { id: '1', name: 'Zainab Bello', username: '@zainab', date: '2 mins ago', status: 'Active' },
    { id: '2', name: 'Emeka Okafor', username: '@emeka_o', date: '15 mins ago', status: 'Active' },
    { id: '3', name: 'Folake Ademola', username: '@folake', date: '1 hour ago', status: 'Flagged' },
    { id: '4', name: 'Ibrahim Musa', username: '@ibrahim', date: '3 hours ago', status: 'Banned' },
  ];

  return (
    <div className="min-h-screen pt-16 bg-muted/30">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Shield className="w-8 h-8 text-primary" /> Admin Dashboard
            </h1>
            <p className="text-muted-foreground">Platform overview and content moderation.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">Export Reports</Button>
            <Button className="gap-2">
              <UserPlus className="w-4 h-4" /> Add Moderator
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                    {stat.icon}
                  </div>
                  <Badge variant="secondary" className="text-[10px]">{stat.trend}</Badge>
                </div>
                <h3 className="text-sm font-medium text-muted-foreground">{stat.label}</h3>
                <p className="text-2xl font-bold">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Charts */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" /> Growth Engagement
              </CardTitle>
              <CardDescription>User registrations and message volume over the last 7 days.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted))" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        borderColor: 'hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="messages" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={3} 
                      dot={false}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="users" 
                      stroke="hsl(var(--accent))" 
                      strokeWidth={3} 
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Recent Moderation Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" /> Recent Users
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {recentUsers.map((u) => (
                <div key={u.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-bold">
                      {u.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold">{u.name}</h4>
                      <p className="text-xs text-muted-foreground">{u.username} • {u.date}</p>
                    </div>
                  </div>
                  <Badge variant={u.status === 'Active' ? 'default' : u.status === 'Flagged' ? 'destructive' : 'secondary'}>
                    {u.status}
                  </Badge>
                </div>
              ))}
              <Button variant="outline" className="w-full mt-4">View All Users</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
