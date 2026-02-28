import React, { useEffect, useRef } from 'react';
import { Sparkles, ArrowRight, Play, Edit3, Layout, Check, X } from 'lucide-react';

const FadeInSection = ({ children, className = "" }) => {
    const domRef = useRef();

    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                }
            });
        }, { threshold: 0.1 });

        const current = domRef.current;
        if (current) observer.observe(current);

        return () => {
            if (current) observer.unobserve(current);
        };
    }, []);

    return (
        <div ref={domRef} className={`fade-in-section ${className}`}>
            {children}
        </div>
    );
};

function App() {
    return (
        <div className="min-h-screen selection:bg-brand-peach selection:text-white">
            {/* Header */}
            <header className="container mx-auto px-6 py-8 flex justify-between items-center animate-fade-in">
                <div className="text-2xl font-extrabold text-brand-coral tracking-tight">CPHfilms</div>
                <nav className="hidden md:flex items-center gap-10 font-medium text-warm-gray">
                    <a href="#" className="hover:text-brand-coral transition-colors">Home</a>
                    <a href="#" className="text-warm-gray-muted hover:text-brand-coral transition-colors">Services</a>
                    <a href="#" className="text-warm-gray-muted hover:text-brand-coral transition-colors">About</a>
                    <a href="#" className="text-warm-gray-muted hover:text-brand-coral transition-colors">Portfolio</a>
                </nav>
                <button className="btn-primary text-sm py-2 px-6">Contact Us</button>
            </header>

            <main>
                {/* Hero Section */}
                <section className="container mx-auto px-6 py-24 text-center max-w-5xl">
                    <div className="animate-fade-in [animation-delay:200ms]">
                        <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-8 tracking-tight">
                            Build Your Personal Brand <br />
                            <span className="text-brand-coral italic">Without Overthinking It.</span>
                        </h1>
                        <p className="text-xl text-warm-gray-muted max-w-2xl mx-auto mb-12 font-medium">
                            We help creators and founders turn ideas into clear content. Strategy, editing, and design handled.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <button className="btn-primary flex items-center gap-2 group">
                                Start a Conversation <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button className="btn-secondary">See What We Do</button>
                        </div>
                    </div>
                </section>

                {/* Intro Section */}
                <section className="bg-white border-y border-gray-50 py-24">
                    <FadeInSection className="container mx-auto px-6 max-w-3xl text-center">
                        <h2 className="text-3xl font-bold mb-10 text-warm-gray">Showing up online shouldn't feel confusing.</h2>
                        <div className="space-y-8 text-lg text-warm-gray-muted leading-relaxed">
                            <p>Many creators and founders know they should post consistently, but they get stuck somewhere between ideas, editing, and design.</p>
                            <p>That’s where we help.</p>
                            <p className="font-bold text-warm-gray text-xl">CPHfilms exists to make personal branding simpler.</p>
                            <p className="text-brand-coral font-bold text-2xl py-2">Clear direction. Clean content. Consistent output.</p>
                            <p>So you can focus on your work while your brand grows alongside it.</p>
                        </div>
                    </FadeInSection>
                </section>

                {/* Who We Work With */}
                <section className="bg-warm-bg py-24">
                    <div className="container mx-auto px-6">
                        <FadeInSection className="text-center mb-16">
                            <h2 className="text-4xl font-extrabold tracking-tight">Who We Work With</h2>
                        </FadeInSection>

                        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                            <FadeInSection className="card-premium group">
                                <div className="w-14 h-14 bg-brand-yellow rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform">
                                    <Edit3 className="w-7 h-7 text-warm-gray" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4">Content Creators</h3>
                                <p className="text-warm-gray-muted mb-6 leading-relaxed">
                                    You want to grow your presence, but figuring out what to post, how to edit, and how to design every piece of content becomes overwhelming.
                                </p>
                                <div className="h-px bg-gray-100 w-12 mb-6 group-hover:w-full transition-all duration-700"></div>
                                <p className="font-bold text-warm-gray">We help bring clarity and structure so your content feels intentional, not random.</p>
                            </FadeInSection>

                            <FadeInSection className="card-premium group" style={{ transitionDelay: '200ms' }}>
                                <div className="w-14 h-14 bg-brand-blue rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform">
                                    <Layout className="w-7 h-7 text-warm-gray" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4">Founders & Leaders</h3>
                                <p className="text-warm-gray-muted mb-6 leading-relaxed">
                                    You have experience, insights, and stories worth sharing. But creating content consistently takes time and energy you often don’t have.
                                </p>
                                <div className="h-px bg-gray-100 w-12 mb-6 group-hover:w-full transition-all duration-700"></div>
                                <p className="font-bold text-warm-gray">We help translate your thinking into content that builds credibility and trust.</p>
                            </FadeInSection>
                        </div>
                    </div>
                </section>

                {/* What We Do */}
                <section className="bg-white py-24">
                    <div className="container mx-auto px-6">
                        <FadeInSection className="text-center mb-16">
                            <h2 className="text-4xl font-extrabold tracking-tight">What We Do</h2>
                        </FadeInSection>

                        <div className="grid lg:grid-cols-3 gap-6">
                            {[
                                {
                                    title: "Personal Branding Strategy",
                                    desc: "Before creating content, we define your direction. Your positioning, your content pillars, and the kind of ideas you should be sharing.",
                                    footer: "So you always know what to post and why.",
                                    bg: "bg-brand-yellow/10",
                                    border: "border-brand-yellow/20"
                                },
                                {
                                    title: "Video Editing & Post Production",
                                    desc: "Your raw footage becomes clean, engaging videos ready for social platforms. Reels, shorts, long-form clips — edited to match your voice.",
                                    footer: "Ready for LinkedIn, Instagram, and YouTube.",
                                    bg: "bg-brand-coral/10",
                                    border: "border-brand-coral/20"
                                },
                                {
                                    title: "Carousel & Thumbnail Design",
                                    desc: "Visuals that make people stop scrolling. Simple, clear designs that support your message and make your content easier to consume.",
                                    footer: "Visual identity that sticks.",
                                    bg: "bg-brand-blue/10",
                                    border: "border-brand-blue/20"
                                }
                            ].map((service, i) => (
                                <FadeInSection key={i} className={`p-10 rounded-brand border ${service.border} ${service.bg} group`} style={{ transitionDelay: `${i * 150}ms` }}>
                                    <h3 className="text-xl font-bold mb-4 text-brand-coral">{service.title}</h3>
                                    <p className="text-warm-gray-muted mb-6 leading-relaxed">{service.desc}</p>
                                    <p className="font-bold text-warm-gray border-l-4 border-brand-coral pl-4">{service.footer}</p>
                                </FadeInSection>
                            ))}
                        </div>
                    </div>
                </section>

                {/* How We Work */}
                <section className="container mx-auto px-6 py-24 max-w-4xl">
                    <FadeInSection className="text-center mb-16">
                        <h2 className="text-4xl font-extrabold tracking-tight mb-4">How We Work</h2>
                        <p className="text-xl text-warm-gray-muted">Our process is simple.</p>
                    </FadeInSection>

                    <div className="space-y-12">
                        {[
                            { step: 1, title: "Understand", desc: "We start by understanding you, your work, and the audience you want to reach." },
                            { step: 2, title: "Create Direction", desc: "We define a clear content approach so your message stays consistent." },
                            { step: 3, title: "Execute", desc: "Editing, design, and content support so you can show up regularly without the stress." }
                        ].map((item, i) => (
                            <FadeInSection key={i} className="flex gap-8 items-start group">
                                <div className="flex-shrink-0 w-12 h-12 bg-brand-coral text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg ring-4 ring-brand-coral/10 group-hover:scale-110 transition-transform">
                                    {item.step}
                                </div>
                                <div className="pt-2">
                                    <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                                    <p className="text-warm-gray-muted text-lg leading-relaxed">{item.desc}</p>
                                </div>
                            </FadeInSection>
                        ))}
                    </div>
                </section>

                {/* Why Us Section */}
                <section className="py-24 overflow-hidden bg-white">
                    <div className="container mx-auto px-6">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <FadeInSection>
                                <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-8">Why CPHfilms</h2>
                                <div className="space-y-6">
                                    <p className="text-lg text-warm-gray-muted">There are many people who can edit a video.</p>
                                    <p className="text-2xl font-bold text-warm-gray leading-tight">
                                        But building a personal brand requires more than just editing.
                                        <span className="block text-brand-coral mt-4">It requires clarity, consistency, and a system that makes showing up easier.</span>
                                    </p>

                                    <div className="pt-6 space-y-4">
                                        <div className="flex items-center gap-4 text-warm-gray-muted font-medium">
                                            <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center"><X className="w-3.5 h-3.5" /></div>
                                            Not complicated strategies.
                                        </div>
                                        <div className="flex items-center gap-4 text-warm-gray-muted font-medium">
                                            <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center"><X className="w-3.5 h-3.5" /></div>
                                            Not trendy tricks.
                                        </div>
                                        <div className="flex items-center gap-4 text-brand-coral font-bold text-xl">
                                            <div className="w-8 h-8 rounded-full bg-brand-coral/10 flex items-center justify-center"><Check className="w-5 h-5" /></div>
                                            Just good content, done consistently.
                                        </div>
                                    </div>
                                </div>
                            </FadeInSection>

                            <FadeInSection className="relative" style={{ transitionDelay: '300ms' }}>
                                <div className="bg-brand-yellow rounded-[40px] p-16 text-center transform rotate-2 hover:rotate-0 transition-transform duration-700">
                                    <div className="text-8xl mb-6">✨</div>
                                    <h3 className="text-3xl font-extrabold leading-snug">Focusing on clarity & consistency above all else.</h3>
                                </div>
                                {/* Decorative elements */}
                                <div className="absolute -top-6 -right-6 w-24 h-24 bg-brand-coral/20 rounded-full blur-2xl animate-pulse"></div>
                                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-blue/20 rounded-full blur-2xl animate-pulse [animation-delay:1s]"></div>
                            </FadeInSection>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="container mx-auto px-6 py-32 text-center">
                    <FadeInSection className="max-w-4xl mx-auto mb-16">
                        <p className="text-2xl font-medium text-warm-gray-muted mb-8 italic">
                            "Personal brands are built one clear piece of content at a time."
                        </p>
                        <p className="text-xl font-bold mb-12">
                            If you’re ready to take your content seriously and want a team that makes the process easier, we’d be happy to help.
                        </p>
                    </FadeInSection>

                    <FadeInSection className="bg-white p-16 md:p-24 rounded-[48px] border border-gray-100 shadow-2xl relative overflow-hidden group">
                        <div className="absolute inset-0 bg-brand-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                        <div className="relative z-10">
                            <Sparkles className="w-12 h-12 text-brand-yellow mx-auto mb-8 animate-bounce" />
                            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Not sure where to start?</h2>
                            <p className="text-xl text-warm-gray-muted mb-12 max-w-xl mx-auto">
                                That's completely fine. Most of our clients begin with a simple conversation.
                            </p>
                            <button className="btn-primary py-5 px-12 text-xl rounded-full shadow-lg hover:shadow-brand-coral/30">
                                Let’s start a conversation
                            </button>
                        </div>
                    </FadeInSection>
                </section>
            </main>

            <footer className="border-t border-gray-100 py-16 bg-white">
                <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div>
                        <div className="text-2xl font-extrabold text-brand-coral mb-2">CPHfilms</div>
                        <p className="text-sm text-warm-gray-muted">© 2026 CPHfilms. Build your brand clearly.</p>
                    </div>
                    <div className="flex gap-8 font-medium text-warm-gray-muted">
                        <a href="#" className="hover:text-brand-coral transition-colors">LinkedIn</a>
                        <a href="#" className="hover:text-brand-coral transition-colors">Instagram</a>
                        <a href="#" className="hover:text-brand-coral transition-colors">Twitter</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;
