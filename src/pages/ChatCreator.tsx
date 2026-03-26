import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, ShieldCheck, ChevronLeft, MoreVertical, Phone, Video, Search, Image, Smile, Paperclip, Check, CheckCheck } from "lucide-react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { creators } from "@/data/mockData";
import Navbar from "@/components/Navbar";

interface Message {
    id: string;
    text: string;
    sender: "user" | "creator";
    timestamp: Date;
    status: "sending" | "sent" | "delivered" | "read";
}

const ChatCreator = () => {
    const { creatorId } = useParams();
    const navigate = useNavigate();
    const creator = creators.find((c) => c.id === creatorId) || creators[0];

    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            text: `Hi! I'm ${creator.name}. Thanks for reaching out about my templates. How can I help you today?`,
            sender: "creator",
            timestamp: new Date(Date.now() - 3600000),
            status: "read",
        },
    ]);
    const [inputText, setInputText] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputText.trim()) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            text: inputText,
            sender: "user",
            timestamp: new Date(),
            status: "sent",
        };

        setMessages([...messages, newMessage]);
        setInputText("");

        // Simulate creator reply
        setTimeout(() => {
            setIsTyping(true);
            setTimeout(() => {
                setIsTyping(false);
                const reply: Message = {
                    id: (Date.now() + 1).toString(),
                    text: "That sounds interesting! I can definitely customize that template for your specific needs. Would you like to hop on a quick call to discuss the details?",
                    sender: "creator",
                    timestamp: new Date(),
                    status: "read",
                };
                setMessages((prev) => [...prev, reply]);
            }, 2000);
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-background flex flex-col pt-20 h-screen overflow-hidden">
            <Navbar />

            <div className="flex-1 container mx-auto max-w-6xl px-4 py-4 flex flex-col md:flex-row gap-6 h-[calc(100vh-5rem)]">

                {/* Sidebar - Contacts Info */}
                <div className="hidden lg:flex flex-col w-80 bg-card border border-border rounded-3xl overflow-hidden shadow-xl shadow-primary/5">
                    <div className="p-6 border-b border-border bg-secondary/20">
                        <h2 className="text-xl font-display font-bold">Conversations</h2>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-2">
                        {creators.map((c) => (
                            <button
                                key={c.id}
                                onClick={() => navigate(`/chat/${c.id}`)}
                                className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${c.id === creator.id ? 'bg-primary/10 border border-primary/20 shadow-sm' : 'hover:bg-secondary/50 border border-transparent'}`}
                            >
                                <div className="relative">
                                    <img src={c.avatar} alt={c.name} className="w-12 h-12 rounded-xl object-cover bg-secondary" />
                                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-background rounded-full" />
                                </div>
                                <div className="flex-1 text-left overflow-hidden">
                                    <div className="flex justify-between items-center mb-0.5">
                                        <p className="font-bold text-sm truncate">{c.name}</p>
                                        <span className="text-[10px] text-muted-foreground">12:45 PM</span>
                                    </div>
                                    <p className="text-xs text-muted-foreground truncate">How can I help you today?</p>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Main Chat Area */}
                <div className="flex-1 flex flex-col bg-card border border-border rounded-3xl overflow-hidden shadow-2xl relative">

                    {/* Chat Header */}
                    <div className="px-6 py-4 border-b border-border bg-card/80 backdrop-blur-md flex items-center justify-between z-10">
                        <div className="flex items-center gap-4">
                            <Link to="/marketplace" className="p-2 hover:bg-secondary rounded-full lg:hidden">
                                <ChevronLeft className="w-5 h-5" />
                            </Link>
                            <div className="relative">
                                <img src={creator.avatar} alt={creator.name} className="w-12 h-12 rounded-xl object-cover bg-secondary" />
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-card rounded-full" />
                            </div>
                            <div>
                                <h3 className="font-bold leading-none mb-1">{creator.name}</h3>
                                <p className="text-xs text-green-500 font-medium">Online</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="p-2.5 hover:bg-secondary rounded-xl text-muted-foreground transition-colors hidden sm:block">
                                <Phone className="w-5 h-5" />
                            </button>
                            <button className="p-2.5 hover:bg-secondary rounded-xl text-muted-foreground transition-colors hidden sm:block">
                                <Video className="w-5 h-5" />
                            </button>
                            <button className="p-2.5 hover:bg-secondary rounded-xl text-muted-foreground transition-colors">
                                <Search className="w-5 h-5" />
                            </button>
                            <button className="p-2.5 hover:bg-secondary rounded-xl text-muted-foreground transition-colors">
                                <MoreVertical className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Messages Container */}
                    <div
                        ref={scrollRef}
                        className="flex-1 overflow-y-auto p-6 space-y-6 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent"
                    >
                        {messages.map((msg, i) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ duration: 0.2 }}
                                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`flex gap-3 max-w-[80%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                    {msg.sender === 'creator' && (
                                        <img src={creator.avatar} alt="" className="w-8 h-8 rounded-lg mt-1 flex-shrink-0" />
                                    )}
                                    <div className="flex flex-col gap-1">
                                        <div className={`px-5 py-3 rounded-[1.5rem] shadow-sm relative overflow-hidden group ${msg.sender === 'user'
                                                ? 'bg-primary text-primary-foreground rounded-tr-none'
                                                : 'bg-secondary text-foreground rounded-tl-none'
                                            }`}>
                                            {msg.sender === 'user' && (
                                                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            )}
                                            <p className="text-sm leading-relaxed">{msg.text}</p>
                                        </div>
                                        <div className={`flex items-center gap-1.5 px-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                            <span className="text-[10px] text-muted-foreground">
                                                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                            {msg.sender === 'user' && (
                                                msg.status === 'read' ? <CheckCheck className="w-3.5 h-3.5 text-primary" /> : <Check className="w-3.5 h-3.5 text-muted-foreground" />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}

                        {isTyping && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex items-center gap-3"
                            >
                                <img src={creator.avatar} alt="" className="w-8 h-8 rounded-lg flex-shrink-0" />
                                <div className="bg-secondary px-5 py-3 rounded-2xl rounded-tl-none">
                                    <div className="flex gap-1">
                                        <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" />
                                        <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                                        <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </div>

                    {/* Chat Input */}
                    <div className="p-6 border-t border-border bg-card">
                        <div className="flex items-center gap-3 p-2 bg-secondary/50 border border-border rounded-2xl focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10 transition-all">
                            <div className="flex items-center px-2">
                                <button className="p-2 hover:bg-card rounded-xl text-muted-foreground transition-colors">
                                    <Paperclip className="w-5 h-5" />
                                </button>
                                <button className="p-2 hover:bg-card rounded-xl text-muted-foreground transition-colors">
                                    <Image className="w-5 h-5" />
                                </button>
                            </div>

                            <form onSubmit={handleSend} className="flex-1 flex items-center gap-2">
                                <input
                                    type="text"
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    placeholder="Type your message..."
                                    className="flex-1 bg-transparent border-none focus:ring-0 text-sm outline-none px-2"
                                />
                                <button className="p-2 hover:bg-card rounded-xl text-muted-foreground transition-colors">
                                    <Smile className="w-5 h-5" />
                                </button>
                                <button
                                    type="submit"
                                    disabled={!inputText.trim()}
                                    className="bg-primary text-primary-foreground p-3 rounded-xl hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 transition-all shadow-lg shadow-primary/20"
                                >
                                    <Send className="w-5 h-5" />
                                </button>
                            </form>
                        </div>
                        <p className="text-[10px] text-center mt-3 text-muted-foreground">
                            <ShieldCheck className="w-3 h-3 inline mr-1 text-primary" />
                            Your messages are end-to-end encrypted
                        </p>
                    </div>
                </div>

                {/* Right Sidebar - Creator Profile Preview */}
                <div className="hidden xl:flex flex-col w-72 h-fit bg-card border border-border rounded-3xl overflow-hidden shadow-xl shadow-primary/5 p-6 text-center">
                    <div className="relative mx-auto mb-4 p-1 rounded-[1.5rem] border-2 border-primary/20 bg-card">
                        <img src={creator.avatar} alt={creator.name} className="w-24 h-24 rounded-2xl object-cover bg-secondary" />
                        <div className="absolute -bottom-2 right-1/2 translate-x-1/2 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg">
                            CREATOR
                        </div>
                    </div>

                    <h4 className="text-lg font-display font-bold mb-1">{creator.name}</h4>
                    <p className="text-xs text-muted-foreground px-4 mb-6 leading-relaxed">
                        {creator.bio}
                    </p>

                    <div className="grid grid-cols-2 gap-3 mb-6">
                        <div className="bg-secondary/40 p-3 rounded-2xl border border-border/50">
                            <p className="text-lg font-bold">{creator.templateCount}</p>
                            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Templates</p>
                        </div>
                        <div className="bg-secondary/40 p-3 rounded-2xl border border-border/50">
                            <p className="text-lg font-bold">4.9</p>
                            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Rating</p>
                        </div>
                    </div>

                    <button className="w-full py-3 bg-secondary text-foreground font-bold rounded-xl border border-border hover:bg-secondary/80 transition-colors text-sm">
                        View Public Profile
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatCreator;
