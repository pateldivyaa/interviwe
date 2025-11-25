import React, { useEffect, useState } from "react";
import { Search, Mail, Phone, MapPin, User, Loader2, Users, TrendingUp } from "lucide-react";

function UserList({ onSelectUser }) {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => {
                setUsers(data);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setLoading(false);
            });
    }, []);

    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase())
    );

    const colors = [
        'from-violet-600 to-indigo-600',
        'from-blue-600 to-cyan-600',
        'from-purple-600 to-pink-600',
        'from-emerald-600 to-teal-600',
        'from-orange-600 to-amber-600',
        'from-fuchsia-600 to-purple-600'
    ];

    return (
        <div className="min-h-screen bg-black relative overflow-hidden">
            {/* Sophisticated Grid Background */}
            <div className="absolute inset-0" style={{
                backgroundImage: `
                    linear-gradient(rgba(139, 92, 246, 0.03) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(139, 92, 246, 0.03) 1px, transparent 1px)
                `,
                backgroundSize: '100px 100px'
            }}></div>

            {/* Animated gradient orbs */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse-slow"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse-slower"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl animate-pulse-slowest"></div>
            </div>

            {/* Top Navigation Bar */}
            <nav className="relative z-50 border-b border-white/5 bg-black/20 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                            <Users className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold text-white">UserHub</span>
                    </div>
                    <div className="flex items-center space-x-6 text-sm">
                        <button className="text-gray-400 hover:text-white transition-colors">About</button>
                        <button className="text-gray-400 hover:text-white transition-colors">Services</button>
                        <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all">
                            Get Started
                        </button>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
                {/* Hero Section */}
                <div className="text-center mb-20">
                    <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-8">
                        <TrendingUp className="w-4 h-4 text-purple-400" />
                        <span className="text-sm text-purple-300 font-medium">Professional Network Platform</span>
                    </div>
                    
                    <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight">
                        <span className="text-white">Connect with</span>
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                            Top Professionals
                        </span>
                    </h1>
                    
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                        Discover and collaborate with talented individuals across the globe. 
                        Build meaningful connections that drive success.
                    </p>
                </div>

                {/* Search Bar */}
                <div className="mb-16 max-w-3xl mx-auto">
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition duration-300"></div>
                        <div className="relative flex items-center">
                            <Search className="absolute left-6 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search professionals by name..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-14 pr-6 py-5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 focus:border-purple-500/50 focus:outline-none text-white placeholder-gray-500 text-lg transition-all"
                            />
                        </div>
                    </div>
                </div>

                {/* Stats Bar */}
                <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
                    {[
                        { label: 'Active Users', value: filteredUsers.length },
                        { label: 'Countries', value: '10+' },
                        { label: 'Connections', value: '5K+' }
                    ].map((stat, i) => (
                        <div key={i} className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                            <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-1">
                                {stat.value}
                            </div>
                            <div className="text-sm text-gray-400 font-medium">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="flex flex-col justify-center items-center py-32">
                        <div className="relative">
                            <Loader2 className="w-20 h-20 text-purple-500 animate-spin" />
                            <div className="absolute inset-0 w-20 h-20 bg-purple-500 rounded-full blur-2xl opacity-30"></div>
                        </div>
                        <p className="text-gray-400 mt-8 text-lg font-medium">Loading professionals...</p>
                    </div>
                )}

                {/* User Grid */}
                {!loading && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredUsers.map((user, index) => (
                            <div
                                key={user.id}
                                onClick={() => onSelectUser(user.id)}
                                className="group relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer overflow-hidden"
                                style={{
                                    animation: `fadeInScale 0.6s ease-out ${index * 0.08}s both`
                                }}
                            >
                                {/* Card shine effect on hover */}
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                
                                {/* Top accent line */}
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                <div className="relative">
                                    {/* Avatar with status indicator */}
                                    <div className="flex items-start justify-between mb-6">
                                        <div className="relative">
                                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${colors[index % colors.length]} flex items-center justify-center text-white text-2xl font-black shadow-xl transform group-hover:scale-110 transition-all duration-500`}>
                                                {user.name.charAt(0)}
                                            </div>
                                            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-4 border-black"></div>
                                        </div>
                                        <div className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20">
                                            <span className="text-xs text-purple-300 font-semibold">Pro</span>
                                        </div>
                                    </div>

                                    {/* User Info */}
                                    <div className="mb-6">
                                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all">
                                            {user.name}
                                        </h3>
                                        <p className="text-gray-400 text-sm font-medium mb-3">@{user.username}</p>
                                        <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                                            {user.company.name}
                                        </p>
                                    </div>

                                    {/* Contact Info */}
                                    <div className="space-y-3 mb-6 pb-6 border-b border-white/10">
                                        <div className="flex items-center text-gray-400 text-sm">
                                            <Mail className="w-4 h-4 mr-3 flex-shrink-0 text-purple-400" />
                                            <span className="truncate">{user.email}</span>
                                        </div>
                                        <div className="flex items-center text-gray-400 text-sm">
                                            <Phone className="w-4 h-4 mr-3 flex-shrink-0 text-blue-400" />
                                            <span>{user.phone.split(' ')[0]}</span>
                                        </div>
                                        <div className="flex items-center text-gray-400 text-sm">
                                            <MapPin className="w-4 h-4 mr-3 flex-shrink-0 text-pink-400" />
                                            <span>{user.address.city}</span>
                                        </div>
                                    </div>

                                    {/* View Profile Button */}
                                    <button className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-purple-600 hover:border-purple-600 transition-all group-hover:shadow-lg group-hover:shadow-purple-500/30">
                                        View Profile
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* No Results */}
                {!loading && filteredUsers.length === 0 && (
                    <div className="text-center py-32">
                        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white/5 border border-white/10 mb-6">
                            <User className="w-12 h-12 text-gray-600" />
                        </div>
                        <p className="text-gray-400 text-2xl font-semibold mb-2">No professionals found</p>
                        <p className="text-gray-600">Try adjusting your search criteria</p>
                    </div>
                )}
            </div>

            <style>{`
                @keyframes fadeInScale {
                    from {
                        opacity: 0;
                        transform: scale(0.9) translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1) translateY(0);
                    }
                }
                
                @keyframes pulse-slow {
                    0%, 100% { opacity: 0.2; transform: scale(1); }
                    50% { opacity: 0.3; transform: scale(1.1); }
                }
                
                @keyframes pulse-slower {
                    0%, 100% { opacity: 0.15; transform: scale(1); }
                    50% { opacity: 0.25; transform: scale(1.15); }
                }
                
                @keyframes pulse-slowest {
                    0%, 100% { opacity: 0.1; transform: scale(1); }
                    50% { opacity: 0.2; transform: scale(1.2); }
                }
                
                .animate-pulse-slow {
                    animation: pulse-slow 8s ease-in-out infinite;
                }
                
                .animate-pulse-slower {
                    animation: pulse-slower 10s ease-in-out infinite;
                }
                
                .animate-pulse-slowest {
                    animation: pulse-slowest 12s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
}

export default UserList;