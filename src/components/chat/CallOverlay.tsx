import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Mic, 
  MicOff, 
  Video, 
  VideoOff, 
  PhoneOff, 
  Maximize2, 
  Minimize2,
  Volume2
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { User } from '../../types/database';

interface CallOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  callType: 'voice' | 'video';
}

export function CallOverlay({ isOpen, onClose, user, callType }: CallOverlayProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    let interval: any;
    if (isOpen) {
      interval = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    } else {
      setDuration(0);
    }
    return () => clearInterval(interval);
  }, [isOpen]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center text-white p-6"
        >
          <div className="absolute top-6 right-6 flex gap-2">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
              <Maximize2 className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center">
            {callType === 'video' && !isVideoOff ? (
              <div className="w-full h-full absolute inset-0 bg-gradient-to-b from-primary/20 to-black/60 flex items-center justify-center">
                 <img 
                  src="https://images.unsplash.com/photo-1531123897727-8f129e16fd3c?w=1200&h=800&fit=crop" 
                  alt="Video Background" 
                  className="w-full h-full object-cover opacity-50"
                />
              </div>
            ) : null}
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-32 h-32 rounded-full border-4 border-primary bg-primary/20 flex items-center justify-center text-5xl font-bold mb-6 overflow-hidden shadow-2xl animate-pulse">
                {user?.profilePhoto ? (
                  <img src={user.profilePhoto} alt={user.fullName} className="w-full h-full object-cover" />
                ) : (
                  user?.fullName.charAt(0)
                )}
              </div>
              <h2 className="text-3xl font-bold mb-2">{user?.fullName}</h2>
              <p className="text-primary font-medium mb-4">{callType === 'video' ? 'Video Calling...' : 'Voice Calling...'}</p>
              <div className="bg-white/10 backdrop-blur-md px-4 py-1 rounded-full text-sm font-mono">
                {formatDuration(duration)}
              </div>
            </div>

            {/* My small video preview */}
            {callType === 'video' && (
              <div className="absolute bottom-32 right-8 w-32 md:w-48 aspect-video bg-muted rounded-2xl border-2 border-white/20 overflow-hidden shadow-2xl z-20">
                {!isVideoOff ? (
                  <div className="w-full h-full bg-primary/20 flex items-center justify-center italic text-xs text-white/50">
                    Camera on
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-zinc-900">
                    <VideoOff className="w-8 h-8 text-white/20" />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="relative z-10 flex items-center gap-6 md:gap-8 bg-white/10 backdrop-blur-xl px-8 md:px-12 py-6 rounded-full border border-white/10 mb-8">
            <Button 
              variant="ghost" 
              size="icon" 
              className={cn(
                "w-14 h-14 rounded-full transition-colors",
                isMuted ? "bg-red-500 hover:bg-red-600 text-white" : "bg-white/10 hover:bg-white/20 text-white"
              )}
              onClick={() => setIsMuted(!isMuted)}
            >
              {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </Button>

            {callType === 'video' && (
              <Button 
                variant="ghost" 
                size="icon" 
                className={cn(
                  "w-14 h-14 rounded-full transition-colors",
                  isVideoOff ? "bg-red-500 hover:bg-red-600 text-white" : "bg-white/10 hover:bg-white/20 text-white"
                )}
                onClick={() => setIsVideoOff(!isVideoOff)}
              >
                {isVideoOff ? <VideoOff className="w-6 h-6" /> : <Video className="w-6 h-6" />}
              </Button>
            )}

            <Button variant="ghost" size="icon" className="w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 text-white">
              <Volume2 className="w-6 h-6" />
            </Button>

            <Button 
              variant="ghost" 
              size="icon" 
              className="w-16 h-16 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-lg"
              onClick={onClose}
            >
              <PhoneOff className="w-8 h-8" />
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
