import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    LayoutDashboard,
    Package,
    MessageSquare,
    Settings,
    TrendingUp,
    DollarSign,
    Users,
    Plus,
    ExternalLink,
    MoreHorizontal,
    Search,
    Bell,
    Wallet,
    CheckCircle2,
    Clock,
    ArrowUpRight,
    ChevronRight,
    Edit2,
    Trash2,
    Eye,
    ShieldCheck,
    CreditCard,
    User as UserIcon,
    X
} from "lucide-react";
import { Link } from "react-router-dom";
import { templates, creators } from "@/data/mockData";
import Navbar from "@/components/Navbar";

const CreatorDashboard = () => {
    const [activeTab, setActiveTab] = useState("dashboard");
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const creator = creators[0]; // Priya Sharma for demo
    const creatorTemplates = templates.filter(t => t.creatorId === creator.id);

    const stats = [
        { label: "Total Revenue", value: "₹45,280", icon: DollarSign, color: "text-green-500", bg: "bg-green-500/10" },
        { label: "Active Products", value: creatorTemplates.length.toString(), icon: Package, color: "text-blue-500", bg: "bg-blue-500/10" },
        { label: "Total Sales", value: "142", icon: TrendingUp, color: "text-primary", bg: "bg-primary/10" },
        { label: "Avg. Rating", value: "4.9", icon: Users, color: "text-orange-500", bg: "bg-orange-500/10" },
    ];

    const recentSales = [
        { id: 1, product: "Royal Floral Wedding Suite", customer: "Rahul K.", amount: "₹499", date: "2 mins ago", status: "Completed" },
        { id: 2, product: "Rustic Charm Wedding Kit", customer: "Sania M.", amount: "₹599", date: "1 hour ago", status: "Completed" },
        { id: 3, product: "Royal Floral Wedding Suite", customer: "Anand S.", amount: "₹499", date: "5 hours ago", status: "Pending" },
    ];

    const renderTabContent = () => {
        switch (activeTab) {
            case "dashboard":
                return (
                    <div className="space-y-10 animate-fade-up">
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-card border border-border p-6 rounded-[2rem] shadow-sm hover:shadow-md transition-shadow group flex items-center gap-6"
                                >
                                    <div className={`${stat.bg} ${stat.color} p-4 rounded-3xl group-hover:scale-110 transition-transform`}>
                                        <stat.icon className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mb-1">{stat.label}</p>
                                        <p className="text-2xl font-bold tracking-tight">{stat.value}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                            <div className="xl:col-span-2 space-y-6">
                                {/* Recent Sales Table */}
                                <div className="bg-card border border-border rounded-[2.5rem] overflow-hidden shadow-sm">
                                    <div className="px-8 py-6 border-b border-border flex items-center justify-between bg-secondary/10">
                                        <h3 className="font-bold text-lg">Recent Direct Payments</h3>
                                        <button className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
                                            View All History <ChevronRight className="w-3 h-3" />
                                        </button>
                                    </div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full">
                                            <thead>
                                                <tr className="text-left bg-secondary/5 text-muted-foreground text-[10px] uppercase font-bold tracking-widest">
                                                    <th className="px-8 py-5">Product</th>
                                                    <th className="px-8 py-5">Customer</th>
                                                    <th className="px-8 py-5">Amount</th>
                                                    <th className="px-8 py-5">Time</th>
                                                    <th className="px-8 py-5">Status</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-border/50">
                                                {recentSales.map((sale) => (
                                                    <tr key={sale.id} className="hover:bg-secondary/20 transition-colors group cursor-pointer">
                                                        <td className="px-8 py-5">
                                                            <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">{sale.product}</p>
                                                        </td>
                                                        <td className="px-8 py-5 text-sm text-muted-foreground">{sale.customer}</td>
                                                        <td className="px-8 py-5 text-sm font-bold">{sale.amount}</td>
                                                        <td className="px-8 py-5 text-xs text-muted-foreground flex items-center gap-1.5 whitespace-nowrap">
                                                            <Clock className="w-3.5 h-3.5" />
                                                            {sale.date}
                                                        </td>
                                                        <td className="px-8 py-5">
                                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${sale.status === 'Completed' ? 'bg-green-500/10 text-green-600' : 'bg-orange-500/10 text-orange-600'
                                                                }`}>
                                                                {sale.status}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                {/* Popular Products */}
                                <div className="bg-card border border-border rounded-[2.5rem] p-8 shadow-sm">
                                    <div className="flex items-center justify-between mb-8">
                                        <h3 className="font-bold text-lg">Top Performing Assets</h3>
                                    </div>
                                    <div className="space-y-4">
                                        {creatorTemplates.map((template, i) => (
                                            <div key={template.id} className="flex items-center justify-between p-4 rounded-2xl hover:bg-secondary/30 transition-all border border-transparent hover:border-border/50 group">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center text-primary font-bold">
                                                        #0{i + 1}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-sm tracking-tight">{template.title}</p>
                                                        <p className="text-xs text-muted-foreground mt-0.5">₹{template.price} • {24 + i * 13} sales</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-6">
                                                    <div className="text-right hidden sm:block">
                                                        <p className="text-sm font-bold">₹{template.price * (20 + i * 5)}</p>
                                                        <p className="text-[10px] text-green-500 font-bold flex items-center gap-0.5 justify-end">
                                                            +{(12 + i * 2)}% <ArrowUpRight className="w-2.5 h-2.5" />
                                                        </p>
                                                    </div>
                                                    <button className="p-2.5 hover:bg-card rounded-xl text-muted-foreground group-hover:text-primary transition-all">
                                                        <ExternalLink className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Notifications & Messages Preview */}
                            <div className="space-y-8">
                                <div className="bg-gradient-to-br from-primary to-accent p-8 rounded-[2.5rem] text-primary-foreground shadow-xl shadow-primary/20 relative overflow-hidden group">
                                    <div className="relative z-10">
                                        <Bell className="w-12 h-12 mb-6 bg-white/20 p-3 rounded-2xl" />
                                        <h3 className="text-2xl font-bold mb-3 leading-tight">Your UPI is working perfectly!</h3>
                                        <p className="text-sm text-primary-foreground/80 mb-8 leading-relaxed">
                                            Priya, you've received 14 transfers today directly to your bank account.
                                        </p>
                                        <div className="flex items-center gap-4">
                                            <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                                                <div className="h-full bg-white w-[85%]" />
                                            </div>
                                            <span className="text-xs font-bold whitespace-nowrap">85% Goal</span>
                                        </div>
                                    </div>
                                    <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-1000" />
                                </div>

                                <div className="bg-card border border-border rounded-[2.5rem] p-8 shadow-sm">
                                    <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                                        <MessageSquare className="w-4 h-4 text-primary" />
                                        Pending Messages
                                    </h4>
                                    <div className="space-y-6">
                                        {[1, 2].map((msg) => (
                                            <div key={msg} onClick={() => setActiveTab("messages")} className="flex gap-4 group cursor-pointer hover:bg-secondary/20 p-2 rounded-xl transition-all">
                                                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Customer${msg}`} alt="" className="w-10 h-10 rounded-xl bg-secondary" />
                                                <div className="flex-1 min-w-0 border-b border-border/50 pb-4 group-last:border-0">
                                                    <div className="flex justify-between items-center mb-1">
                                                        <p className="font-bold text-sm">Customer {msg}</p>
                                                        <span className="text-[10px] text-muted-foreground font-medium">10m ago</span>
                                                    </div>
                                                    <p className="text-xs text-muted-foreground truncate leading-relaxed">Is the template customizable?</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <button onClick={() => setActiveTab("messages")} className="w-full mt-6 py-3 flex items-center justify-center gap-2 bg-secondary text-foreground font-bold rounded-xl text-xs hover:bg-primary hover:text-primary-foreground transition-all">
                                        Go to Inbox <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case "products":
                return (
                    <div className="animate-fade-up space-y-8">
                        <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-bold">My Products ({creatorTemplates.length})</h2>
                            <button
                                onClick={() => setIsAddModalOpen(true)}
                                className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-bold hover:scale-105 transition-all shadow-lg shadow-primary/20"
                            >
                                <Plus className="w-5 h-5" /> Add New Product
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {creatorTemplates.map((template) => (
                                <div key={template.id} className="bg-card border border-border rounded-3xl overflow-hidden group hover:shadow-xl transition-all">
                                    <div className="h-48 bg-secondary relative overflow-hidden">
                                        <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600" alt="" className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700 opacity-60" />
                                        <div className="absolute top-4 right-4 flex gap-2">
                                            <button className="p-2 bg-white/80 dark:bg-black/80 backdrop-blur-md rounded-lg text-foreground hover:bg-primary hover:text-white transition-colors">
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button className="p-2 bg-white/80 dark:bg-black/80 backdrop-blur-md rounded-lg text-red-500 hover:bg-red-500 hover:text-white transition-colors">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-[10px] font-bold text-primary uppercase tracking-widest bg-primary/10 px-2 py-0.5 rounded-md">{template.category}</span>
                                            <p className="font-bold text-lg">₹{template.price}</p>
                                        </div>
                                        <h3 className="font-bold mb-4 group-hover:text-primary transition-colors">{template.title}</h3>
                                        <div className="flex items-center justify-between pt-4 border-t border-border/50">
                                            <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium">
                                                <span className="flex items-center gap-1"><Users className="w-3 h-3" /> 42 sales</span>
                                                <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3" /> ₹12.4k</span>
                                            </div>
                                            <button className="text-primary hover:underline text-xs font-bold leading-none flex items-center gap-1">
                                                <Eye className="w-3.5 h-3.5" /> Preview
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <button
                                onClick={() => setIsAddModalOpen(true)}
                                className="border-2 border-dashed border-border rounded-3xl flex flex-col items-center justify-center p-10 group hover:border-primary/50 hover:bg-primary/5 transition-all text-muted-foreground hover:text-primary min-h-[300px]"
                            >
                                <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <Plus className="w-8 h-8" />
                                </div>
                                <p className="font-bold">Add Another Product</p>
                                <p className="text-xs mt-2">Maximum 50 products allowed</p>
                            </button>
                        </div>
                    </div>
                );
            case "messages":
                return (
                    <div className="animate-fade-up space-y-8">
                        <h2 className="text-2xl font-bold">Unified Inbox</h2>
                        <div className="bg-card border border-border rounded-[2.5rem] overflow-hidden">
                            {[1, 2, 3, 4].map((msg) => (
                                <div key={msg} className="flex items-center gap-6 p-6 border-b border-border/50 hover:bg-secondary/30 transition-all cursor-pointer group">
                                    <div className="relative shrink-0">
                                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=User${msg}`} alt="" className="w-14 h-14 rounded-2xl bg-secondary object-cover" />
                                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-4 border-card rounded-full" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-center mb-1">
                                            <h4 className="font-bold">Customer Name {msg}</h4>
                                            <span className="text-xs text-muted-foreground">Oct 24, 2:30 PM</span>
                                        </div>
                                        <p className="text-sm text-muted-foreground truncate group-hover:text-foreground transition-colors">
                                            Hello Priya, I really love your "Floral Wedding Suite" template. Is it possible to add a custom QR code directly into the design?
                                        </p>
                                    </div>
                                    <Link to="/chat/c1" className="p-3 bg-secondary rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                                        <MessageSquare className="w-5 h-5" />
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case "settings":
                return (
                    <div className="animate-fade-up max-w-4xl space-y-8">
                        <h2 className="text-2xl font-bold">Profile Settings</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Profile Card */}
                            <div className="bg-card border border-border p-8 rounded-[2.5rem] space-y-8">
                                <div className="flex flex-col items-center">
                                    <div className="relative mb-4 group cursor-pointer">
                                        <img src={creator.avatar} alt="" className="w-32 h-32 rounded-[2rem] object-cover ring-4 ring-primary/10 group-hover:ring-primary/30 transition-all" />
                                        <div className="absolute inset-0 bg-black/40 rounded-[2rem] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Edit2 className="w-6 h-6 text-white" />
                                        </div>
                                    </div>
                                    <h3 className="font-bold text-xl">{creator.name}</h3>
                                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest mt-1">Creator Since 2022</p>
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-2">Display Name</label>
                                        <input type="text" defaultValue={creator.name} className="w-full h-12 px-4 bg-secondary/30 border border-border rounded-xl focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-2">Professional Bio</label>
                                        <textarea defaultValue={creator.bio} rows={3} className="w-full p-4 bg-secondary/30 border border-border rounded-xl focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none resize-none" />
                                    </div>
                                </div>
                            </div>

                            {/* Account Details */}
                            <div className="space-y-8">
                                <div className="bg-card border border-border p-8 rounded-[2.5rem] space-y-6">
                                    <div className="flex items-center gap-4 mb-2">
                                        <div className="p-3 bg-primary/10 rounded-xl">
                                            <ShieldCheck className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold">Payment Methods (UPI)</h4>
                                            <p className="text-xs text-muted-foreground">Verified for 100% direct payouts</p>
                                        </div>
                                    </div>
                                    <div className="p-6 bg-secondary/20 border border-border/50 rounded-2xl relative group">
                                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Primary VPA</p>
                                        <p className="font-bold text-lg">{creator.upiId}</p>
                                        <button className="absolute top-4 right-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity"><Edit2 className="w-4 h-4" /></button>
                                    </div>
                                    <div className="flex items-center gap-3 p-4 bg-green-500/5 border border-green-500/20 rounded-2xl">
                                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                                        <p className="text-[10px] font-bold text-green-600">Your payments are currently active and public.</p>
                                    </div>
                                </div>

                                <div className="bg-card border border-border p-8 rounded-[2.5rem] space-y-6">
                                    <div className="flex items-center gap-4 mb-2">
                                        <div className="p-3 bg-secondary/50 rounded-xl">
                                            <Settings className="w-6 h-6 text-muted-foreground" />
                                        </div>
                                        <h4 className="font-bold">Preferences</h4>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-medium">Public Storefront</p>
                                        <div className="w-11 h-6 bg-primary rounded-full relative"><div className="absolute right-1 top-1 bg-white w-4 h-4 rounded-full" /></div>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-medium">Direct Message Alerts</p>
                                        <div className="w-11 h-6 bg-primary rounded-full relative"><div className="absolute right-1 top-1 bg-white w-4 h-4 rounded-full" /></div>
                                    </div>
                                </div>

                                <button className="w-full py-4 bg-primary text-primary-foreground font-bold rounded-2xl shadow-xl shadow-primary/25 hover:scale-105 transition-all">
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] dark:bg-background text-foreground flex flex-col pt-20">
            <Navbar />

            <div className="flex-1 container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">

                {/* Sidebar Navigation */}
                <aside className="flex flex-col w-full lg:w-72 shrink-0 gap-8">
                    <div className="bg-card border border-border rounded-[2rem] p-8 shadow-sm">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="relative">
                                <img src={creator.avatar} alt="" className="w-14 h-14 rounded-2xl object-cover bg-secondary" />
                                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary border-4 border-card rounded-full flex items-center justify-center">
                                    <CheckCircle2 className="w-2 h-2 text-white" />
                                </div>
                            </div>
                            <div>
                                <h3 className="font-bold text-lg leading-tight">{creator.name}</h3>
                                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mt-1">Pro Creator</p>
                            </div>
                        </div>

                        <nav className="space-y-2 flex flex-col sm:flex-row lg:flex-col gap-2 sm:gap-4 lg:gap-2">
                            {[
                                { id: "dashboard", icon: LayoutDashboard, label: "Overview" },
                                { id: "products", icon: Package, label: "My Products" },
                                { id: "messages", icon: MessageSquare, label: "Messages", badge: "3" },
                                { id: "analytics", icon: TrendingUp, label: "Analytics" },
                                { id: "wallet", icon: Wallet, label: "Payouts" },
                                { id: "settings", icon: Settings, label: "Settings" },
                            ].map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
                                    className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all group ${activeTab === item.id ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'}`}
                                >
                                    <div className="flex items-center gap-4">
                                        <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-white' : 'group-hover:text-primary'} transition-colors`} />
                                        <span className="font-bold text-sm tracking-tight">{item.label}</span>
                                    </div>
                                    {item.badge && (
                                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${activeTab === item.id ? 'bg-white text-primary' : 'bg-primary/10 text-primary'}`}>
                                            {item.badge}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </nav>
                    </div>

                    <div className="hidden lg:block bg-primary/5 border border-primary/20 rounded-[2rem] p-8 relative overflow-hidden group">
                        <div className="relative z-10 text-center">
                            <Plus className="w-10 h-10 text-primary mx-auto mb-4 bg-primary/10 p-2 rounded-xl" />
                            <h4 className="font-bold mb-2 text-sm">Ready to sell more?</h4>
                            <p className="text-[10px] text-muted-foreground mb-6 leading-relaxed px-2">Launch a new template today and keep 100% of your earnings.</p>
                            <button
                                onClick={() => setIsAddModalOpen(true)}
                                className="w-full py-3 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-105 transition-all text-sm"
                            >
                                Add New Product
                            </button>
                        </div>
                        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-700" />
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 min-w-0">

                    {/* Dashboard Header */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-10">
                        <div className="text-center sm:text-left">
                            <motion.h1
                                key={activeTab}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="text-3xl font-display font-bold mb-2 capitalize"
                            >
                                {activeTab === 'dashboard' ? `Welcome Back, ${creator.name.split(' ')[0]}! 👋` : `${activeTab.replace('-', ' ')}`}
                            </motion.h1>
                            <p className="text-muted-foreground text-sm font-medium">
                                {activeTab === 'dashboard' ? "Here's what's happening with your products today." : `Manage your ${activeTab} and optimizations.`}
                            </p>
                        </div>
                        <div className="flex items-center gap-4 w-full sm:w-auto">
                            <div className="relative flex-1 sm:w-64">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Search sales..."
                                    className="w-full h-12 pl-12 pr-4 bg-card border border-border rounded-xl focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-sm outline-none shadow-sm"
                                />
                            </div>
                            <button className="relative p-3 bg-card border border-border rounded-xl hover:bg-secondary transition-colors shadow-sm">
                                <Bell className="w-5 h-5" />
                                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-card" />
                            </button>
                        </div>
                    </div>

                    <div className="min-h-[400px]">
                        {renderTabContent()}
                    </div>
                </main>
            </div>

            {/* Add Product Modal */}
            <AnimatePresence>
                {isAddModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsAddModalOpen(false)}
                            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-2xl bg-card border border-border rounded-[2.5rem] shadow-2xl p-8 sm:p-12 overflow-hidden"
                        >
                            <button
                                onClick={() => setIsAddModalOpen(false)}
                                className="absolute top-8 right-8 p-2 hover:bg-secondary rounded-xl transition-colors"
                                title="Close"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <div className="flex items-center gap-4 mb-10">
                                <div className="p-4 bg-primary/10 rounded-2xl text-primary">
                                    <Package className="w-8 h-8" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold">Add New Template</h2>
                                    <p className="text-sm text-muted-foreground">List a new digital asset for sale.</p>
                                </div>
                            </div>

                            <form onSubmit={(e) => { e.preventDefault(); setIsAddModalOpen(false); }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4 md:col-span-2">
                                    <label className="text-sm font-bold pl-1">Template Title</label>
                                    <input type="text" placeholder="e.g. Modern Wedding Invitation Pack" className="w-full h-14 px-4 bg-secondary/30 border border-border rounded-2xl focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none" required />
                                </div>
                                <div className="space-y-4">
                                    <label className="text-sm font-bold pl-1">Category</label>
                                    <select className="w-full h-14 px-4 bg-secondary/30 border border-border rounded-2xl focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none appearance-none">
                                        <option>Wedding</option>
                                        <option>Resume</option>
                                        <option>Social Media</option>
                                        <option>Presentation</option>
                                    </select>
                                </div>
                                <div className="space-y-4">
                                    <label className="text-sm font-bold pl-1">Price (INR)</label>
                                    <div className="relative">
                                        <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                        <input type="number" placeholder="499" className="w-full h-14 pl-12 pr-4 bg-secondary/30 border border-border rounded-2xl focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none" required />
                                    </div>
                                </div>
                                <div className="space-y-4 md:col-span-2">
                                    <label className="text-sm font-bold pl-1">Upload Preview</label>
                                    <div className="border-2 border-dashed border-border rounded-3xl p-10 text-center hover:bg-secondary/20 transition-all cursor-pointer">
                                        <Plus className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                                        <p className="text-sm font-bold">Click to upload thumbnail</p>
                                        <p className="text-[10px] text-muted-foreground mt-1">PNG, JPG up to 10MB</p>
                                    </div>
                                </div>
                                <div className="md:col-span-2 pt-4">
                                    <button className="w-full h-14 bg-primary text-primary-foreground font-bold rounded-2xl shadow-xl shadow-primary/25 hover:scale-[1.02] active:scale-95 transition-all text-lg">
                                        Publish Template
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Footer */}
            <footer className="py-10 border-t border-border mt-auto">
                <div className="container mx-auto px-6 text-center text-xs text-muted-foreground tracking-widest font-bold uppercase">
                    Digital Draft Creator Console • 2024
                </div>
            </footer>
        </div>
    );
};

export default CreatorDashboard;
