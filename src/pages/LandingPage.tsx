import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Navbar } from '../components/layout/Navbar';
import { 
  MessageCircle, 
  Users, 
  Video, 
  Mic, 
  ShieldCheck, 
  Globe,
  ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function LandingPage() {
  const features = [
    {
      icon: <MessageCircle className="w-6 h-6 text-primary" />,
      title: "Real-time Messaging",
      description: "Chat with friends and family instantly with our fast and secure messaging system."
    },
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: "Public Communities",
      description: "Join vibrant Nigerian communities and participate in discussions that matter to you."
    },
    {
      icon: <Video className="w-6 h-6 text-primary" />,
      title: "Crystal Clear Calls",
      description: "Connect via high-quality voice and video calls, even on low bandwidth."
    },
    {
      icon: <Mic className="w-6 h-6 text-primary" />,
      title: "Voice Rooms",
      description: "Drop in on live voice conversations. It's like a radio show where you can talk."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary" />,
      title: "Safe & Secure",
      description: "Your privacy is our priority. We use industry-standard encryption to keep your data safe."
    },
    {
      icon: <Globe className="w-6 h-6 text-primary" />,
      title: "Naija Focus",
      description: "Built by Nigerians, for Nigerians. Experience a platform that understands our culture."
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary/5 py-20 lg:py-32">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight mb-6">
              Connect. Chat. <br />
              <span className="text-primary font-bold">Build Community.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              The modern social platform for Nigeria. Share moments, join communities, 
              and stay connected with the people that matter most.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/signup">
                <Button size="lg" className="px-8">Get Started</Button>
              </Link>
              <Link to="/communities">
                <Button size="lg" variant="outline" className="px-8">Explore Communities</Button>
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/f77af611-38e9-4a38-8749-54aa12f79e9b/hero-image-7ab7e089-1780825007116.webp" 
                alt="Naija Connect Hero"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4 text-foreground">Why choose Naija Connect?</h2>
            <p className="text-muted-foreground">Everything you need for seamless communication and community building in one place.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 rounded-2xl border bg-card hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-3xl p-12 lg:p-20 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
            <div className="relative z-10">
              <h2 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-6">
                Ready to connect with your community?
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-10 max-w-xl mx-auto">
                Join thousands of Nigerians already building and sharing on Naija Connect. 
                Your people are waiting for you.
              </p>
              <Link to="/signup">
                <Button size="lg" variant="secondary" className="px-10 h-14 text-lg">
                  Join Naija Connect Today <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2 text-primary font-bold text-xl">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
                <MessageSquare className="w-5 h-5" />
              </div>
              <span>Naija Connect</span>
            </div>
            
            <div className="flex gap-8 text-sm text-muted-foreground">
              <Link to="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link to="#" className="hover:text-primary transition-colors">Terms of Service</Link>
              <Link to="#" className="hover:text-primary transition-colors">Contact Us</Link>
            </div>
            
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Naija Connect. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function MessageSquare(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}
