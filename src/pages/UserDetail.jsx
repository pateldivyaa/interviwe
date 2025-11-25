import React, { useEffect, useState } from "react";
import { Mail, Phone, MapPin, ArrowLeft, Loader2, Globe, Building2, ExternalLink } from "lucide-react";

function UserDetail({ userId, onBack }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
            .then((res) => res.json())
            .then((data) => {
                setUser(data);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setLoading(false);
            });
    }, [userId]);

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex justify-center items-center">
                <div className="relative">
                    <Loader2 className="w-20 h-20 text-purple-500 animate-spin" />
                    <div className="absolute inset-0 w-20 h-20 bg-purple-500 rounded-full blur-2xl opacity-30"></div>
                </div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="min-h-screen bg-black flex justify-center items-center">
                <p className="text-gray-400 text-xl">User not found</p>
            </div>
        );
    }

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
                            <Building2 className="w-6 h-6 text-white" />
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
                {/* Back Button */}
                <button
                    onClick={onBack}
                    className="group mb-12 flex items-center px-6 py-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-gray-300 hover:text-white hover:border-purple-500/50 transition-all duration-300"
                >
                    <ArrowLeft className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
                    <span className="font-semibold">Back to Directory</span>
                </button>

                {/* User Profile Card */}
                <div className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/10">
                    {/* Header Section with Gradient */}
                    <div className="relative h-48 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 overflow-hidden">
                        <div className="absolute inset-0 bg-black/10"></div>
                        <div className="absolute inset-0" style={{
                            backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
                        }}></div>
                    </div>

                    <div className="relative px-8 pb-8">
                        {/* Avatar overlapping header */}
                        <div className="flex flex-col md:flex-row md:items-end -mt-16 mb-8">
                            <div className="relative group">
                                <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
                                <div className="relative w-32 h-32 rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-5xl font-black shadow-2xl border-4 border-black">
                                    {user.name.charAt(0)}
                                </div>
                                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 rounded-full border-4 border-black"></div>
                            </div>
                            <div className="mt-4 md:mt-0 md:ml-6 md:mb-3">
                                <h1 className="text-4xl md:text-5xl font-black text-white mb-2">
                                    {user.name}
                                </h1>
                                <p className="text-xl text-purple-300 font-medium mb-2">@{user.username}</p>
                                <div className="inline-flex px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20">
                                    <span className="text-sm text-purple-300 font-semibold">Pro Member</span>
                                </div>
                            </div>
                        </div>

                        {/* Details Grid */}
                        <div className="grid md:grid-cols-2 gap-6 mb-8">
                            {/* Email */}
                            <div className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-cyan-500/50 transition-all duration-500 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="relative flex items-start space-x-4">
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-xl group-hover:scale-110 transition-transform duration-500">
                                        <Mail className="w-7 h-7 text-white" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-2">Email Address</p>
                                        <p className="text-white font-medium text-lg break-words">{user.email}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-500 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="relative flex items-start space-x-4">
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center flex-shrink-0 shadow-xl group-hover:scale-110 transition-transform duration-500">
                                        <Phone className="w-7 h-7 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-2">Phone Number</p>
                                        <p className="text-white font-medium text-lg">{user.phone}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Website */}
                            <div className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-pink-500/50 transition-all duration-500 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-pink-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="relative flex items-start space-x-4">
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center flex-shrink-0 shadow-xl group-hover:scale-110 transition-transform duration-500">
                                        <Globe className="w-7 h-7 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-2">Website</p>
                                        <p className="text-white font-medium text-lg flex items-center">
                                            {user.website}
                                            <ExternalLink className="w-4 h-4 ml-2 opacity-50" />
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Company */}
                            <div className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-emerald-500/50 transition-all duration-500 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="relative flex items-start space-x-4">
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center flex-shrink-0 shadow-xl group-hover:scale-110 transition-transform duration-500">
                                        <Building2 className="w-7 h-7 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-2">Company</p>
                                        <p className="text-white font-bold text-lg mb-1">{user.company.name}</p>
                                        <p className="text-gray-400 text-sm italic">"{user.company.catchPhrase}"</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Address Section */}
                        <div className="relative group bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-orange-500/50 transition-all duration-500 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
                            <div className="relative flex items-start space-x-6">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center flex-shrink-0 shadow-xl group-hover:scale-110 transition-transform duration-500">
                                    <MapPin className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-3">Full Address</p>
                                    <p className="text-white font-semibold text-xl mb-2">{user.address.street}, {user.address.suite}</p>
                                    <p className="text-gray-300 text-lg">{user.address.city}, {user.address.zipcode}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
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

export default UserDetail;