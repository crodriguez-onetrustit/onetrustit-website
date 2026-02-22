import React from 'react';
import Link from 'next/link';
import { Shield, Lock, Server, Cloud, Wifi, Cpu, ArrowRight, CheckCircle, Phone, Mail, MapPin, Clock, Zap, Eye, Users, Award } from 'lucide-react';

export default function OneTrustITLanding() {
    const services = [
        {
            icon: Server,
            title: 'Managed IT Services',
            description: 'Proactive monitoring and maintenance to keep your systems running smoothly 24/7.'
        },
        {
            icon: Lock,
            title: 'Cybersecurity Protection',
            description: 'Advanced threat detection, firewall management, and comprehensive security audits.'
        },
        {
            icon: Cloud,
            title: 'Cloud Solutions',
            description: 'Seamless cloud migration, backup, and disaster recovery services.'
        },
        {
            icon: Wifi,
            title: 'Network Infrastructure',
            description: 'Robust networking solutions with optimized performance and reliability.'
        },
        {
            icon: Cpu,
            title: 'IT Consulting',
            description: 'Strategic technology planning to align IT with your business goals.'
        },
        {
            icon: Shield,
            title: 'Data Backup & Recovery',
            description: 'Automated backups and rapid recovery to minimize downtime and protect your data.'
        }
    ];

    const stats = [
        { value: '500+', label: 'Clients Protected' },
        { value: '99.9%', label: 'Uptime Guaranteed' },
        { value: '15+', label: 'Years Experience' },
        { value: '24/7', label: 'Support Available' }
    ];

    const trustBadges = [
        { icon: Award, text: 'Certified Partners' },
        { icon: CheckCircle, text: 'Licensed & Insured' },
        { icon: Users, text: 'Expert Team' },
        { icon: Eye, text: 'Transparent Pricing' }
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800/50">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <Shield className="w-10 h-10 text-cyan-400" />
                                <div className="absolute -inset-1 bg-cyan-400/20 blur-lg rounded-full" />
                            </div>
                            <div>
                                <span className="text-xl font-bold tracking-wide">ONE TRUST</span>
                                <span className="text-cyan-400 font-bold"> IT</span>
                            </div>
                        </div>
                        <div className="hidden md:flex items-center gap-8">
                            <Link href="#services" className="text-slate-300 hover:text-cyan-400 transition-colors text-sm font-medium">Services</Link>
                            <Link href="#why-us" className="text-slate-300 hover:text-cyan-400 transition-colors text-sm font-medium">Why Us</Link>
                            <Link href="#testimonials" className="text-slate-300 hover:text-cyan-400 transition-colors text-sm font-medium">Testimonials</Link>
                            <Link href="#contact" className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-5 py-2 rounded-lg font-semibold transition-colors text-sm">
                                Get Started
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-1000" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-conic from-cyan-500/5 via-blue-600/5 to-cyan-500/5 rounded-full blur-2xl animate-spin-slow" />
                </div>

                {/* Grid Pattern */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute inset-0" style={{
                        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                        backgroundSize: '50px 50px'
                    }} />
                </div>

                <div className="relative z-10 container mx-auto px-6 text-center">
                    {/* Shield Badge */}
                    <div className="mb-8 flex justify-center">
                        <div className="relative group">
                            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur-xl opacity-40 group-hover:opacity-60 transition-opacity" />
                            <div className="relative bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
                                <Shield className="w-20 h-20 text-cyan-400 mx-auto mb-2" />
                                <div className="text-xs text-slate-400 uppercase tracking-widest">Your Digital Guardian</div>
                            </div>
                        </div>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                        <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                            Enterprise-Grade
                        </span>
                        <br />
                        <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                            IT Security
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-slate-400 mb-10 max-w-3xl mx-auto leading-relaxed">
                        Protecting New Jersey businesses with <span className="text-cyan-400 font-semibold">uncompromising security</span>, 
                        reliable managed IT services, and 24/7 expert support.
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                        <Link href="#contact" className="group bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-cyan-500/25 flex items-center gap-2">
                            Free Security Assessment
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <a href="tel:5551234567" className="group bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all flex items-center gap-2">
                            <Phone className="w-5 h-5 text-cyan-400" />
                            (555) 123-4567
                        </a>
                    </div>

                    {/* Trust Signals */}
                    <div className="mt-16 flex flex-wrap justify-center gap-6">
                        {trustBadges.map((badge, index) => (
                            <div key={index} className="flex items-center gap-2 text-slate-500 text-sm">
                                <badge.icon className="w-4 h-4 text-cyan-400" />
                                {badge.text}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
                    <div className="w-6 h-10 border-2 border-slate-600 rounded-full flex justify-center pt-2">
                        <div className="w-1.5 h-3 bg-cyan-400 rounded-full" />
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-slate-900/50 border-y border-slate-800/50">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-slate-400 font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="py-24 relative">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 px-4 py-2 rounded-full text-cyan-400 text-sm font-medium mb-6">
                            <Zap className="w-4 h-4" />
                            Our Services
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Complete <span className="text-cyan-400">IT Solutions</span>
                        </h2>
                        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                            From proactive monitoring to rapid incident response, we handle every aspect of your IT infrastructure.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((service, index) => (
                            <div key={index} className="group relative bg-slate-900/50 border border-slate-800/50 rounded-2xl p-8 hover:border-cyan-500/30 transition-all hover:shadow-2xl hover:shadow-cyan-500/10">
                                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="relative">
                                    <div className="w-14 h-14 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        <service.icon className="w-7 h-7 text-cyan-400" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-slate-400 leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section id="why-us" className="py-24 bg-slate-900/50">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 px-4 py-2 rounded-full text-cyan-400 text-sm font-medium mb-6">
                                <Shield className="w-4 h-4" />
                                Why One Trust IT
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                                Your Business Deserves <span className="text-cyan-400">Uncompromising Protection</span>
                            </h2>
                            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                                In today's threat landscape, you need an IT partner who prioritizes your security as much as you do. We combine enterprise-grade solutions with personalized service.
                            </p>

                            <div className="space-y-4">
                                {[
                                    '24/7 Monitoring & Rapid Response',
                                    'Proactive Threat Prevention',
                                    'Fixed Monthly IT Budget',
                                    'Local New Jersey Support Team',
                                    'Microsoft & Cisco Certified Engineers',
                                    '99.9% Uptime Guarantee'
                                ].map((item, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                                        <span className="text-slate-300">{item}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-10">
                                <Link href="#contact" className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-6 py-3 rounded-lg font-bold transition-colors">
                                    Schedule Consultation
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl blur-xl opacity-20" />
                            <div className="relative bg-slate-900 border border-slate-800 rounded-3xl p-8">
                                <Shield className="w-24 h-24 text-cyan-400 mx-auto mb-6" />
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-white mb-2">Your Shield Against</div>
                                    <div className="text-xl text-cyan-400 mb-6">Cyber Threats</div>
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div className="bg-slate-800/50 rounded-xl p-4 text-center">
                                            <div className="text-2xl font-bold text-cyan-400">0</div>
                                            <div className="text-slate-400">Data Breaches</div>
                                        </div>
                                        <div className="bg-slate-800/50 rounded-xl p-4 text-center">
                                            <div className="text-2xl font-bold text-cyan-400">100%</div>
                                            <div className="text-slate-400">Client Focus</div>
                                        </div>
                                        <div className="bg-slate-800/50 rounded-xl p-4 text-center">
                                            <div className="text-2xl font-bold text-cyan-400">24/7</div>
                                            <div className="text-slate-400">Protection</div>
                                        </div>
                                        <div className="bg-slate-800/50 rounded-xl p-4 text-center">
                                            <div className="text-2xl font-bold text-cyan-400">∞</div>
                                            <div className="text-slate-400">Commitment</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/20 to-blue-900/20" />
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
                </div>
                <div className="relative z-10 container mx-auto px-6 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Ready to <span className="text-cyan-400">Secure</span> Your Business?
                    </h2>
                    <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
                        Join hundreds of New Jersey businesses who trust One Trust IT for their technology needs.
                    </p>
                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                        <Link href="#contact" className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-cyan-500/25">
                            Get Your Free Quote
                        </Link>
                        <a href="tel:5551234567" className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all">
                            Call (555) 123-4567
                        </a>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-24 bg-slate-900/50">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">
                                Get In <span className="text-cyan-400">Touch</span>
                            </h2>
                            <p className="text-xl text-slate-400">
                                Ready to transform your IT infrastructure? Let's start the conversation.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-6 mb-12">
                            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center hover:border-cyan-500/30 transition-colors">
                                <Phone className="w-10 h-10 text-cyan-400 mx-auto mb-4" />
                                <h3 className="font-bold mb-2">Phone</h3>
                                <p className="text-slate-400">(555) 123-4567</p>
                            </div>
                            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center hover:border-cyan-500/30 transition-colors">
                                <Mail className="w-10 h-10 text-cyan-400 mx-auto mb-4" />
                                <h3 className="font-bold mb-2">Email</h3>
                                <p className="text-slate-400">info@onetrustit.com</p>
                            </div>
                            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center hover:border-cyan-500/30 transition-colors">
                                <MapPin className="w-10 h-10 text-cyan-400 mx-auto mb-4" />
                                <h3 className="font-bold mb-2">Location</h3>
                                <p className="text-slate-400">New Jersey, USA</p>
                            </div>
                        </div>

                        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12">
                            <form className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                                        <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors" placeholder="Your Name" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                                        <input type="email" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors" placeholder="your@email.com" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">Phone</label>
                                    <input type="tel" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors" placeholder="(555) 123-4567" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">How Can We Help?</label>
                                    <textarea rows={4} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors" placeholder="Tell us about your IT needs..." />
                                </div>
                                <button type="submit" className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-cyan-500/25">
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 border-t border-slate-800">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-3">
                            <Shield className="w-8 h-8 text-cyan-400" />
                            <div>
                                <span className="font-bold">ONE TRUST</span>
                                <span className="text-cyan-400 font-bold"> IT</span>
                            </div>
                        </div>
                        <p className="text-slate-500 text-sm">
                            © 2025 One Trust IT. All rights reserved.
                        </p>
                        <div className="flex items-center gap-6 text-sm text-slate-500">
                            <a href="#" className="hover:text-cyan-400 transition-colors">Privacy</a>
                            <a href="#" className="hover:text-cyan-400 transition-colors">Terms</a>
                            <a href="#" className="hover:text-cyan-400 transition-colors">Sitemap</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
