import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navbar } from '../components/layout/Navbar';
import { storage } from '../lib/storage';
import { CallOverlay } from '../components/chat/CallOverlay';
import { Message, Conversation, User } from '../types/database';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { ScrollArea } from '../components/ui/scroll-area';
import { 
  Send, 
  Paperclip, 
  Smile, 
  Mic, 
  MoreVertical, 
  Phone, 
  Video,
  ChevronLeft,
  MessageSquare
} from 'lucide-react';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

export default function ChatPage() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [chatUser, setChatUser] = useState<User | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isCallOpen, setIsCallOpen] = useState(false);
  const [callType, setCallType] = useState<'voice' | 'video'>('voice');

  useEffect(() => {
    if (user) {
      const convos = storage.getConversations(user.id);
      setConversations(convos);
      if (convos.length > 0 && !activeConversation) {
        setActiveConversation(convos[0]);
      }
    }
  }, [user]);

  useEffect(() => {
    if (activeConversation) {
      const msgs = storage.getMessages(activeConversation.id);
      setMessages(msgs);
      
      // Get the other participant
      const otherId = activeConversation.participants.find(id => id !== user?.id);
      if (otherId) {
        const otherUser = storage.getUsers().find(u => u.id === otherId);
        setChatUser(otherUser || null);
      }
    }
  }, [activeConversation, user]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeConversation || !user) return;

    const message: Message = {
      id: Math.random().toString(36).substr(2, 9),
      sender: user.id,
      conversation: activeConversation.id,
      content: newMessage,
      messageType: 'text',
      timestamp: new Date().toISOString(),
      deliveredStatus: true,
      readStatus: false,
      editedStatus: false,
    };

    storage.saveMessage(message);
    setMessages([...messages, message]);
    setNewMessage('');
  };

  return (
    <div className="h-screen flex flex-col pt-16 bg-background">
      <Navbar />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Conversations List */}
        <aside className={cn(
          "w-full md:w-80 lg:w-96 border-r flex flex-col bg-muted/20",
          activeConversation ? "hidden md:flex" : "flex"
        )}>
          <div className="p-4 border-b bg-background">
            <h2 className="text-xl font-bold mb-4">Messages</h2>
            <div className="relative">
              <Input placeholder="Search messages..." className="pl-10" />
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <Search className="w-4 h-4" />
              </div>
            </div>
          </div>
          
          <ScrollArea className="flex-1">
            <div className="p-2 space-y-1">
              {conversations.length > 0 ? (
                conversations.map((convo) => {
                  const otherId = convo.participants.find(id => id !== user?.id);
                  const otherUser = storage.getUsers().find(u => u.id === otherId);
                  
                  return (
                    <button
                      key={convo.id}
                      onClick={() => setActiveConversation(convo)}
                      className={cn(
                        "w-full flex items-center gap-3 p-3 rounded-lg transition-colors text-left",
                        activeConversation?.id === convo.id 
                          ? "bg-primary/10 text-primary" 
                          : "hover:bg-muted"
                      )}
                    >
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center font-bold">
                          {otherUser?.fullName.charAt(0)}
                        </div>
                        {otherUser?.onlineStatus === 'online' && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold truncate text-foreground">{otherUser?.fullName}</h4>
                          <span className="text-xs text-muted-foreground">
                            {convo.lastActivity ? format(new Date(convo.lastActivity), 'HH:mm') : ''}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground truncate">{convo.lastMessage || 'No messages yet'}</p>
                      </div>
                    </button>
                  );
                })
              ) : (
                <div className="p-8 text-center text-muted-foreground">
                  <p>No conversations yet.</p>
                  <Button variant="link">Find friends to chat</Button>
                </div>
              )}
            </div>
          </ScrollArea>
        </aside>

        {/* Chat Window */}
        <main className={cn(
          "flex-1 flex flex-col bg-background relative",
          !activeConversation ? "hidden md:flex items-center justify-center" : "flex"
        )}>
          {activeConversation ? (
            <>
              {/* Chat Header */}
              <header className="h-16 border-b flex items-center justify-between px-4 sticky top-0 bg-background/80 backdrop-blur-sm z-10">
                <div className="flex items-center gap-3">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="md:hidden"
                    onClick={() => setActiveConversation(null)}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </Button>
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-bold">
                    {chatUser?.fullName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold">{chatUser?.fullName}</h3>
                    <p className="text-xs text-green-500 font-medium">
                      {chatUser?.onlineStatus === 'online' ? 'Online' : 'Offline'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => {
                      setCallType('voice');
                      setIsCallOpen(true);
                    }}
                  >
                    <Phone className="w-5 h-5" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => {
                      setCallType('video');
                      setIsCallOpen(true);
                    }}
                  >
                    <Video className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="icon"><MoreVertical className="w-5 h-5" /></Button>
                </div>
              </header>

              {/* Messages Area */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4 max-w-4xl mx-auto">
                  {messages.map((msg, index) => {
                    const isMe = msg.sender === user?.id;
                    return (
                      <div 
                        key={msg.id} 
                        className={cn(
                          "flex",
                          isMe ? "justify-end" : "justify-start"
                        )}
                      >
                        <div className={cn(
                          "max-w-[80%] md:max-w-[70%] px-4 py-2 rounded-2xl shadow-sm",
                          isMe 
                            ? "bg-primary text-primary-foreground rounded-br-none" 
                            : "bg-muted text-foreground rounded-bl-none"
                        )}>
                          <p className="text-sm md:text-base whitespace-pre-wrap">{msg.content}</p>
                          <div className={cn(
                            "text-[10px] mt-1 flex items-center justify-end gap-1 opacity-70",
                            isMe ? "text-primary-foreground" : "text-muted-foreground"
                          )}>
                            {format(new Date(msg.timestamp), 'HH:mm')}
                            {isMe && (
                              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-primary-foreground"><path d="M20 6 9 17l-5-5"/></svg>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={scrollRef} />
                </div>
              </ScrollArea>

              {/* Input Area */}
              <div className="p-4 border-t bg-background">
                <form 
                  onSubmit={handleSendMessage}
                  className="max-w-4xl mx-auto flex items-end gap-2"
                >
                  <div className="flex gap-1 mb-1">
                    <Button variant="ghost" size="icon" type="button"><Paperclip className="w-5 h-5" /></Button>
                    <Button variant="ghost" size="icon" type="button"><Smile className="w-5 h-5" /></Button>
                  </div>
                  <div className="flex-1">
                    <Input 
                      placeholder="Type a message..." 
                      className="min-h-[44px] rounded-2xl bg-muted/50 border-none focus-visible:ring-primary"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                    />
                  </div>
                  <div className="flex gap-1 mb-1">
                    {newMessage.trim() ? (
                      <Button size="icon" className="rounded-full w-10 h-10 shadow-lg" type="submit">
                        <Send className="w-5 h-5" />
                      </Button>
                    ) : (
                      <Button variant="ghost" size="icon" type="button" className="rounded-full">
                        <Mic className="w-5 h-5" />
                      </Button>
                    )}
                  </div>
                </form>
              </div>
            </>
          ) : (
            <div className="text-center p-8">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6">
                <MessageSquare className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Select a conversation</h2>
              <p className="text-muted-foreground max-w-xs mx-auto">
                Pick a friend or community from the list to start chatting.
              </p>
            </div>
          )}

          <CallOverlay 
            isOpen={isCallOpen} 
            onClose={() => setIsCallOpen(false)} 
            user={chatUser}
            callType={callType}
          />
        </main>
      </div>
    </div>
  );
}

function Search(props: any) {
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
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}
