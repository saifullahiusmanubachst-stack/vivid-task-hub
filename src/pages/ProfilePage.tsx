import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navbar } from '../components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { toast } from 'sonner';
import { 
  User, 
  Camera, 
  Mail, 
  AtSign, 
  Info, 
  Shield, 
  Bell,
  Save
} from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    username: user?.username || '',
    email: user?.email || '',
    bio: user?.bio || '',
  });

  const handleSave = () => {
    toast.success('Profile updated successfully!');
  };

  return (
    <div className="min-h-screen pt-16 bg-muted/30 pb-20">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">Settings</h1>
        
        <div className="grid md:grid-cols-3 gap-8">
          <aside className="space-y-1">
            <Button variant="ghost" className="w-full justify-start gap-3 bg-white shadow-sm font-bold">
              <User className="w-5 h-5 text-primary" /> Edit Profile
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3">
              <Shield className="w-5 h-5" /> Privacy & Security
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3">
              <Bell className="w-5 h-5" /> Notifications
            </Button>
          </aside>

          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-col items-center sm:flex-row gap-6 pb-6 border-b">
                  <div className="relative group">
                    <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center text-4xl font-bold overflow-hidden border-4 border-background shadow-lg">
                      {user?.profilePhoto ? (
                        <img src={user.profilePhoto} alt={user.fullName} className="w-full h-full object-cover" />
                      ) : (
                        user?.fullName.charAt(0)
                      )}
                    </div>
                    <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                      <Camera className="w-4 h-4" />
                    </button>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{user?.fullName}</h3>
                    <p className="text-sm text-muted-foreground mb-3">Update your photo and personal details.</p>
                    <Button variant="outline" size="sm">Remove Photo</Button>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="flex items-center gap-2">
                      <User className="w-4 h-4 text-muted-foreground" /> Full Name
                    </Label>
                    <Input 
                      id="fullName" 
                      value={formData.fullName} 
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="username" className="flex items-center gap-2">
                      <AtSign className="w-4 h-4 text-muted-foreground" /> Username
                    </Label>
                    <Input 
                      id="username" 
                      value={formData.username}
                      onChange={(e) => setFormData({...formData, username: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="email" className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-muted-foreground" /> Email Address
                    </Label>
                    <Input 
                      id="email" 
                      type="email" 
                      value={formData.email}
                      disabled
                    />
                    <p className="text-[10px] text-muted-foreground">Email cannot be changed directly.</p>
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="bio" className="flex items-center gap-2">
                      <Info className="w-4 h-4 text-muted-foreground" /> Bio
                    </Label>
                    <Textarea 
                      id="bio" 
                      placeholder="Tell us about yourself..." 
                      className="resize-none h-32"
                      value={formData.bio}
                      onChange={(e) => setFormData({...formData, bio: e.target.value})}
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <Button onClick={handleSave} className="gap-2 px-8">
                    <Save className="w-4 h-4" /> Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
