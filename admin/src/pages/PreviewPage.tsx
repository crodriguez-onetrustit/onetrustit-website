import { useParams, useNavigate } from 'react-router-dom';

interface PreviewPageProps {
    showToast: (title: string, message: string, type: 'success' | 'error' | 'info') => void;
}

function PreviewPage({ showToast }: PreviewPageProps) {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();

    const template = getTemplateData(slug || '');

    const handleUseTemplate = async () => {
        try {
            const response = await fetch('/api/sites', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: `New ${template?.name || 'Site'}`,
                    template: slug,
                    client: 'demo-client',
                    url: `https://${slug}-demo.onetru.st`
                })
            });

            if (response.ok) {
                showToast('Success', 'Site created! Redirecting to sites...', 'success');
                setTimeout(() => navigate('/sites'), 1500);
            } else {
                showToast('Error', 'Failed to create site', 'error');
            }
        } catch (error) {
            showToast('Error', 'Failed to create site', 'error');
        }
    };

    if (!template) {
        return (
            <div style={{ padding: '100px 40px', textAlign: 'center', fontFamily: 'Arial, sans-serif', background: '#f5f5f5', minHeight: '100vh' }}>
                <h1>Template Not Found</h1>
                <p>The template "{slug}" was not found.</p>
                <button onClick={() => navigate('/templates')} style={{ marginTop: '20px', padding: '10px 20px', background: '#6366f1', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    Back to Templates
                </button>
            </div>
        );
    }

    return (
        <div style={{ padding: '40px 20px', background: '#f5f5f5', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                {/* Template Card */}
                <div style={{
                    background: '#fff',
                    borderRadius: '12px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                    overflow: 'hidden',
                    marginBottom: '20px'
                }}>
                    {/* Header with icon and color */}
                    <div style={{
                        background: `linear-gradient(135deg, ${template.color}, ${darkenColor(template.color, 20)})`,
                        padding: '30px 20px',
                        textAlign: 'center',
                        color: '#fff'
                    }}>
                        <div style={{ fontSize: '48px', marginBottom: '12px' }}>
                            <i className={`fas fa-${template.icon}`}></i>
                        </div>
                        <h1 style={{ fontSize: '24px', marginBottom: '4px' }}>{template.name}</h1>
                        <p style={{ fontSize: '14px', opacity: 0.9 }}>{template.category}</p>
                    </div>

                    {/* Content */}
                    <div style={{ padding: '20px' }}>
                        <p style={{ color: '#666', lineHeight: '1.5', marginBottom: '16px' }}>{template.description}</p>

                        <div style={{ marginBottom: '16px' }}>
                            <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#333', marginBottom: '8px' }}>Features:</div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                {template.features.map((feature: string, i: number) => (
                                    <span key={i} style={{
                                        background: '#f0f0f0',
                                        color: '#666',
                                        padding: '4px 8px',
                                        borderRadius: '12px',
                                        fontSize: '12px'
                                    }}>
                                        {feature}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div style={{ fontSize: '12px', color: '#999', marginBottom: '16px' }}>
                            Template ID: {template.id} • Color: {template.color}
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                    <button
                        onClick={() => navigate('/templates')}
                        style={{
                            padding: '12px 24px',
                            background: '#6c757d',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '14px'
                        }}
                    >
                        ← Back
                    </button>
                    <button
                        onClick={handleUseTemplate}
                        style={{
                            padding: '12px 24px',
                            background: template.color,
                            color: '#fff',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            fontWeight: 'bold'
                        }}
                    >
                        Use Template
                    </button>
                </div>
            </div>
        </div>
    );
}

function getTemplateName(slug: string): string {
    const names: Record<string, string> = {
        restaurant: 'Restaurant',
        legal: 'Legal',
        wellness: 'Wellness',
        tech: 'Tech Startup',
        realestate: 'Real Estate',
        fitness: 'Fitness',
        homeservices: 'Home Services',
        medical: 'Medical',
        'junk-removal': 'Junk Removal'
    };
    return names[slug] || 'Site';
}

function getTemplateData(slug: string) {
    const templates: Record<string, {
        id: string;
        name: string;
        slug: string;
        category: string;
        description: string;
        icon: string;
        color: string;
        features: string[];
    }> = {
        restaurant: {
            id: 'restaurant',
            name: 'Restaurant',
            slug: 'restaurant',
            category: 'Food & Beverage',
            description: 'Elegant restaurant website with menu display, reservations, and gallery features.',
            icon: 'utensils',
            color: '#c2410c',
            features: ['Menu', 'Reservations', 'Gallery']
        },
        legal: {
            id: 'legal',
            name: 'Legal',
            slug: 'legal',
            category: 'Professional',
            description: 'Professional law firm website with attorney profiles, practice areas, and case results.',
            icon: 'gavel',
            color: '#1e3a5f',
            features: ['Attorneys', 'Practice Areas']
        },
        wellness: {
            id: 'wellness',
            name: 'Wellness',
            slug: 'wellness',
            category: 'Healthcare',
            description: 'Spa and wellness website with booking system, treatment details, and testimonials.',
            icon: 'spa',
            color: '#059669',
            features: ['Booking', 'Treatments']
        },
        tech: {
            id: 'tech',
            name: 'Tech Startup',
            slug: 'tech',
            category: 'Technology',
            description: 'Modern SaaS website with product showcase, pricing tables, and customer testimonials.',
            icon: 'rocket',
            color: '#6366f1',
            features: ['Product', 'Pricing']
        },
        realestate: {
            id: 'realestate',
            name: 'Real Estate',
            slug: 'realestate',
            category: 'Property',
            description: 'Real estate agency website with property listings, agent profiles, and search functionality.',
            icon: 'home',
            color: '#0369a1',
            features: ['Listings', 'Agents']
        },
        fitness: {
            id: 'fitness',
            name: 'Fitness',
            slug: 'fitness',
            category: 'Health',
            description: 'Gym and fitness website with class schedules, membership options, and trainer profiles.',
            icon: 'dumbbell',
            color: '#dc2626',
            features: ['Classes', 'Membership']
        },
        homeservices: {
            id: 'homeservices',
            name: 'Home Services',
            slug: 'homeservices',
            category: 'Service Business',
            description: 'Home services website with service showcase, pricing, and booking system.',
            icon: 'wrench',
            color: '#ca8a04',
            features: ['Booking', 'Quotes']
        },
        medical: {
            id: 'medical',
            name: 'Medical',
            slug: 'medical',
            category: 'Healthcare',
            description: 'Medical practice website with appointment scheduling, doctor profiles, and patient portal.',
            icon: 'heart-pulse',
            color: '#0891b2',
            features: ['Appointments', 'Patient Portal']
        },
        'junk-removal': {
            id: 'junk-removal',
            name: 'Junk Removal',
            slug: 'junk-removal',
            category: 'Service Business',
            description: 'Junk removal website with service areas, pricing calculator, and booking system.',
            icon: 'trash',
            color: '#16a34a',
            features: ['Residential', 'Commercial']
        }
    };

    return templates[slug] || null;
}

function darkenColor(hex: string, percent: number): string {
    const num = parseInt(hex.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.min(255, Math.max(0, (num >> 16) + amt));
    const G = Math.min(255, Math.max(0, ((num >> 8) & 0x0000FF) + amt));
    const B = Math.min(255, Math.max(0, (num & 0x0000FF) + amt));
    return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
}

function getTemplateContent(slug: string, onUse: () => void, onBack: () => void) {
    const templates: Record<string, JSX.Element> = {
        restaurant: (
            <div style={{ fontFamily: 'Georgia, serif', width: '100%' }}>
                <nav style={{ background: '#1a1a1a', padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ color: '#fff', fontSize: '24px', fontWeight: 'bold' }}>La Bella Italia</div>
                    <div style={{ display: 'flex', gap: '30px' }}>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Home</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Menu</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>About</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Reserve</a>
                    </div>
                </nav>
                <header style={{ background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200) center/cover', height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', textAlign: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '56px', marginBottom: '20px' }}>Authentic Italian Cuisine</h1>
                        <p style={{ fontSize: '20px', marginBottom: '30px' }}>Handmade pasta, fresh ingredients, unforgettable flavors</p>
                        <button style={{ background: '#c2410c', color: '#fff', border: 'none', padding: '15px 40px', fontSize: '18px', cursor: 'pointer' }}>Reserve a Table</button>
                    </div>
                </header>
                <section style={{ padding: '60px 40px', maxWidth: '1200px', margin: '0 auto' }}>
                    <h2 style={{ textAlign: 'center', fontSize: '36px', marginBottom: '40px' }}>Featured Dishes</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }}>
                        <div style={{ background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                            <div style={{ height: '200px', background: 'url(https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400) center/cover', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                            <div style={{ padding: '20px' }}>
                                <h3 style={{ marginBottom: '10px' }}>Spaghetti Carbonara</h3>
                                <p style={{ color: '#666' }}>Classic Roman pasta with pancetta, egg, and pecorino</p>
                            </div>
                        </div>
                        <div style={{ background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                            <div style={{ height: '200px', background: 'url(https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400) center/cover', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                            <div style={{ padding: '20px' }}>
                                <h3 style={{ marginBottom: '10px' }}>Margherita Pizza</h3>
                                <p style={{ color: '#666' }}>San Marzano tomatoes, fresh mozzarella, basil</p>
                            </div>
                        </div>
                        <div style={{ background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                            <div style={{ height: '200px', background: 'url(https://images.unsplash.com/photo-1544025162-d76690b68f11?w=400) center/cover', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                            <div style={{ padding: '20px' }}>
                                <h3 style={{ marginBottom: '10px' }}>Tiramisu</h3>
                                <p style={{ color: '#666' }}>Espresso-soaked ladyfingers with mascarpone cream</p>
                            </div>
                        </div>
                    </div>
                </section>
                <div style={{ textAlign: 'center', padding: '40px', background: '#1a1a1a', color: '#fff', position: 'sticky', bottom: 0, zIndex: 100, display: 'flex', justifyContent: 'center', gap: '12px' }}>
                    <button onClick={onBack} style={{ background: '#333', color: '#fff', border: 'none', padding: '10px 20px', cursor: 'pointer', borderRadius: '4px' }}>← Back</button>
                    <button onClick={onUse} style={{ background: '#c2410c', color: '#fff', border: 'none', padding: '10px 24px', cursor: 'pointer', borderRadius: '4px' }}>Use This Template</button>
                </div>
            </div>
        ),
        legal: (
            <div style={{ fontFamily: 'Arial, sans-serif', width: '100%' }}>
                <nav style={{ background: '#1e3a5f', padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ color: '#fff', fontSize: '24px', fontWeight: 'bold' }}>Johnson & Associates</div>
                    <div style={{ display: 'flex', gap: '30px' }}>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Practice Areas</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Attorneys</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Results</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Contact</a>
                    </div>
                </nav>
                <header style={{ background: 'linear-gradient(rgba(30,58,95,0.9), rgba(30,58,95,0.9)), url(https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=1200) center/cover', backgroundSize: 'cover', backgroundPosition: 'center', height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', textAlign: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '52px', marginBottom: '20px' }}>Justice You Can Trust</h1>
                        <p style={{ fontSize: '20px', marginBottom: '30px' }}>Over 30 years of experience fighting for your rights</p>
                        <button style={{ background: '#d4a574', color: '#1e3a5f', border: 'none', padding: '15px 40px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' }}>Free Consultation</button>
                    </div>
                </header>
                <section style={{ padding: '60px 40px', background: '#fff' }}>
                    <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '30px' }}>
                        {['Personal Injury', 'Family Law', 'Criminal Defense', 'Corporate Law'].map(area => (
                            <div key={area} style={{ textAlign: 'center', padding: '30px', border: '2px solid #1e3a5f', borderRadius: '8px' }}>
                                <div style={{ fontSize: '40px', marginBottom: '15px' }}>⚖️</div>
                                <h3 style={{ color: '#1e3a5f' }}>{area}</h3>
                            </div>
                        ))}
                    </div>
                </section>
                <div style={{ textAlign: 'center', padding: '40px', background: '#1e3a5f', color: '#fff', position: 'sticky', bottom: 0, zIndex: 100, display: 'flex', justifyContent: 'center', gap: '12px' }}>
                    <button onClick={onBack} style={{ background: '#1a1a2e', color: '#fff', border: 'none', padding: '10px 20px', cursor: 'pointer', borderRadius: '4px' }}>← Back</button>
                    <button onClick={onUse} style={{ background: '#d4a574', color: '#1e3a5f', border: 'none', padding: '10px 24px', cursor: 'pointer', borderRadius: '4px', fontWeight: 'bold' }}>Use This Template</button>
                </div>
            </div>
        ),
        wellness: (
            <div style={{ fontFamily: 'Georgia, serif', width: '100%' }}>
                <nav style={{ background: '#059669', padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ color: '#fff', fontSize: '24px', fontWeight: 'bold' }}>Serenity Spa</div>
                    <div style={{ display: 'flex', gap: '30px' }}>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Services</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Treatments</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>About</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Book Now</a>
                    </div>
                </nav>
                <header style={{ background: 'linear-gradient(rgba(5,150,105,0.7), rgba(5,150,105,0.7)), url(https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200) center/cover', backgroundSize: 'cover', backgroundPosition: 'center', height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', textAlign: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '52px', marginBottom: '20px' }}>Find Your Inner Peace</h1>
                        <p style={{ fontSize: '20px', marginBottom: '30px' }}>Relax, rejuvenate, and restore your balance</p>
                        <button style={{ background: '#fff', color: '#059669', border: 'none', padding: '15px 40px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' }}>Book Appointment</button>
                    </div>
                </header>
                <section style={{ padding: '60px 40px', background: '#ecfdf5' }}>
                    <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                        <h2 style={{ color: '#059669', fontSize: '36px', marginBottom: '30px' }}>Our Popular Treatments</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                            {['Swedish Massage', 'Hot Stone Therapy', 'Facial Rejuvenation', 'Aromatherapy', 'Body Scrub', 'Reflexology'].map(treatment => (
                                <div key={treatment} style={{ background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                                    <h4 style={{ color: '#059669', marginBottom: '10px' }}>{treatment}</h4>
                                    <p style={{ color: '#666', fontSize: '14px' }}>60 minutes - $120</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                <div style={{ textAlign: 'center', padding: '40px', background: '#059669', color: '#fff', position: 'sticky', bottom: 0, zIndex: 100, display: 'flex', justifyContent: 'center', gap: '12px' }}>
                    <button onClick={onBack} style={{ background: '#047857', color: '#fff', border: 'none', padding: '10px 20px', cursor: 'pointer', borderRadius: '4px' }}>← Back</button>
                    <button onClick={onUse} style={{ background: '#fff', color: '#059669', border: 'none', padding: '10px 24px', cursor: 'pointer', borderRadius: '4px', fontWeight: 'bold' }}>Use This Template</button>
                </div>
            </div>
        ),
        tech: (
            <div style={{ fontFamily: 'Inter, Arial, sans-serif', width: '100%' }}>
                <nav style={{ background: '#fff', padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e5e7eb' }}>
                    <div style={{ color: '#6366f1', fontSize: '24px', fontWeight: 'bold' }}>NovaTech</div>
                    <div style={{ display: 'flex', gap: '30px' }}>
                        <a href="#" style={{ color: '#374151', textDecoration: 'none' }}>Product</a>
                        <a href="#" style={{ color: '#374151', textDecoration: 'none' }}>Solutions</a>
                        <a href="#" style={{ color: '#374151', textDecoration: 'none' }}>Pricing</a>
                        <a href="#" style={{ color: '#374151', textDecoration: 'none' }}>About</a>
                    </div>
                </nav>
                <header style={{ background: '#f8fafc', padding: '100px 40px', textAlign: 'center' }}>
                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <span style={{ background: '#dbeafe', color: '#6366f1', padding: '6px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: '500' }}>New v2.0 Released</span>
                        <h1 style={{ fontSize: '56px', margin: '20px 0', color: '#1e293b' }}>Build faster with NovaTech</h1>
                        <p style={{ fontSize: '20px', color: '#64748b', marginBottom: '30px' }}>The all-in-one platform for modern software development. Ship products 10x faster.</p>
                        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
                            <button style={{ background: '#6366f1', color: '#fff', border: 'none', padding: '15px 30px', fontSize: '16px', borderRadius: '8px', cursor: 'pointer' }}>Start Free</button>
                            <button style={{ background: '#fff', color: '#6366f1', border: '1px solid #6366f1', padding: '15px 30px', fontSize: '16px', borderRadius: '8px', cursor: 'pointer' }}>Watch Demo</button>
                        </div>
                    </div>
                </header>
                <section style={{ padding: '80px 40px', background: '#fff' }}>
                    <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px', textAlign: 'center' }}>
                        <div>
                            <div style={{ fontSize: '48px', marginBottom: '15px' }}>⚡</div>
                            <h3 style={{ color: '#1e293b' }}>Lightning Fast</h3>
                            <p style={{ color: '#64748b' }}>10x faster build times</p>
                        </div>
                        <div>
                            <div style={{ fontSize: '48px', marginBottom: '15px' }}>🔒</div>
                            <h3 style={{ color: '#1e293b' }}>Enterprise Security</h3>
                            <p style={{ color: '#64748b' }}>SOC2 compliant</p>
                        </div>
                        <div>
                            <div style={{ fontSize: '48px', marginBottom: '15px' }}>🌐</div>
                            <h3 style={{ color: '#1e293b' }}>Global CDN</h3>
                            <p style={{ color: '#64748b' }}>Edge computing worldwide</p>
                        </div>
                    </div>
                </section>
                <div style={{ textAlign: 'center', padding: '40px', background: '#f8fafc', borderTop: '1px solid #e5e7eb', position: 'sticky', bottom: 0, zIndex: 100, display: 'flex', justifyContent: 'center', gap: '12px' }}>
                    <button onClick={onBack} style={{ background: '#e5e7eb', color: '#1e293b', border: 'none', padding: '10px 20px', cursor: 'pointer', borderRadius: '4px' }}>← Back</button>
                    <button onClick={onUse} style={{ background: '#6366f1', color: '#fff', border: 'none', padding: '10px 24px', cursor: 'pointer', borderRadius: '4px' }}>Use This Template</button>
                </div>
            </div>
        ),
        realestate: (
            <div style={{ fontFamily: 'Arial, sans-serif', width: '100%' }}>
                <nav style={{ background: '#0369a1', padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ color: '#fff', fontSize: '24px', fontWeight: 'bold' }}>Coastal Realty</div>
                    <div style={{ display: 'flex', gap: '30px' }}>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Properties</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Agents</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Valuation</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Contact</a>
                    </div>
                </nav>
                <header style={{ background: 'linear-gradient(rgba(3,105,161,0.8), rgba(3,105,161,0.8)), url(https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200) center/cover', backgroundSize: 'cover', backgroundPosition: 'center', height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', textAlign: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '52px', marginBottom: '20px' }}>Find Your Dream Home</h1>
                        <p style={{ fontSize: '20px', marginBottom: '30px' }}>Premium properties in most desirable locations</p>
                        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                            <input placeholder="City, ZIP, or Address" style={{ padding: '15px 20px', width: '300px', border: 'none', borderRadius: '4px' }} />
                            <button style={{ background: '#f59e0b', color: '#0369a1', border: 'none', padding: '15px 30px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>Search</button>
                        </div>
                    </div>
                </header>
                <section style={{ padding: '60px 40px', background: '#fff' }}>
                    <h2 style={{ textAlign: 'center', fontSize: '36px', marginBottom: '40px', color: '#0369a1' }}>Featured Properties</h2>
                    <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }}>
                        {[
                            { price: '$850,000', beds: 4, baths: 3, address: '123 Ocean View Dr' },
                            { price: '$1,200,000', beds: 5, baths: 4, address: '456 Luxury Lane' },
                            { price: '$675,000', beds: 3, baths: 2, address: '789 Garden St' }
                        ].map((home, i) => (
                            <div key={i} style={{ borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                                <div style={{ height: '200px', background: `url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop) center/cover`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                                <div style={{ padding: '20px' }}>
                                    <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#0369a1', marginBottom: '10px' }}>{home.price}</div>
                                    <p style={{ color: '#666' }}>{home.beds} beds • {home.baths} baths • {home.address}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
                <div style={{ textAlign: 'center', padding: '40px', background: '#0369a1', color: '#fff', position: 'sticky', bottom: 0, zIndex: 100, display: 'flex', justifyContent: 'center', gap: '12px' }}>
                    <button onClick={onBack} style={{ background: '#0c4a6e', color: '#fff', border: 'none', padding: '10px 20px', cursor: 'pointer', borderRadius: '4px' }}>← Back</button>
                    <button onClick={onUse} style={{ background: '#f59e0b', color: '#0369a1', border: 'none', padding: '10px 24px', cursor: 'pointer', borderRadius: '4px', fontWeight: 'bold' }}>Use This Template</button>
                </div>
            </div>
        ),
        fitness: (
            <div style={{ fontFamily: 'Arial, sans-serif', background: '#111', width: '100%' }}>
                <nav style={{ background: '#111', padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #333' }}>
                    <div style={{ color: '#ef4444', fontSize: '28px', fontWeight: 'bold', fontStyle: 'italic' }}>IRON GYM</div>
                    <div style={{ display: 'flex', gap: '30px' }}>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Classes</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Training</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Membership</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Contact</a>
                    </div>
                </nav>
                <header style={{ background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200) center/cover', backgroundSize: 'cover', backgroundPosition: 'center', height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', textAlign: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '56px', marginBottom: '20px', fontWeight: 'bold' }}>TRANSFORM YOUR BODY</h1>
                        <p style={{ fontSize: '20px', marginBottom: '30px', color: '#ccc' }}>World-class equipment • Expert trainers • 24/7 Access</p>
                        <button style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '15px 40px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' }}>Start Your Free Trial</button>
                    </div>
                </header>
                <section style={{ padding: '60px 40px' }}>
                    <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
                        {['CrossFit', 'HIIT', 'Yoga', 'Spinning'].map(cls => (
                            <div key={cls} style={{ background: '#1a1a1a', padding: '30px', textAlign: 'center', borderRadius: '8px', border: '1px solid #333' }}>
                                <div style={{ fontSize: '40px', marginBottom: '15px' }}>💪</div>
                                <h3 style={{ color: '#fff', marginBottom: '10px' }}>{cls}</h3>
                                <p style={{ color: '#999', fontSize: '14px' }}>Daily Classes Available</p>
                            </div>
                        ))}
                    </div>
                </section>
                <div style={{ textAlign: 'center', padding: '40px', background: '#111', borderTop: '1px solid #333', color: '#fff', position: 'sticky', bottom: 0, zIndex: 100, display: 'flex', justifyContent: 'center', gap: '12px' }}>
                    <button onClick={onBack} style={{ background: '#333', color: '#fff', border: 'none', padding: '10px 20px', cursor: 'pointer', borderRadius: '4px' }}>← Back</button>
                    <button onClick={onUse} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '10px 24px', cursor: 'pointer', borderRadius: '4px', fontWeight: 'bold' }}>Use This Template</button>
                </div>
            </div>
        ),
        homeservices: (
            <div style={{ fontFamily: 'Arial, sans-serif', width: '100%' }}>
                <nav style={{ background: '#ca8a04', padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ color: '#fff', fontSize: '24px', fontWeight: 'bold' }}>HandyPro Services</div>
                    <div style={{ display: 'flex', gap: '30px' }}>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Services</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Pricing</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Reviews</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Book Now</a>
                    </div>
                </nav>
                <header style={{ background: 'linear-gradient(rgba(202,138,4,0.8), rgba(202,138,4,0.8)), url(https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200) center/cover', backgroundSize: 'cover', backgroundPosition: 'center', height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', textAlign: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '52px', marginBottom: '20px' }}>Your Home, Our Priority</h1>
                        <p style={{ fontSize: '20px', marginBottom: '30px' }}>Professional repairs and renovations you can trust</p>
                        <button style={{ background: '#fff', color: '#ca8a04', border: 'none', padding: '15px 40px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' }}>Get Free Quote</button>
                    </div>
                </header>
                <section style={{ padding: '60px 40px', background: '#fff' }}>
                    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                        <h2 style={{ textAlign: 'center', fontSize: '36px', marginBottom: '40px', color: '#ca8a04' }}>Our Services</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }}>
                            {['Plumbing Repairs', 'Electrical Work', 'Painting', 'HVAC Maintenance', 'Carpentry', 'General Handyman'].map(service => (
                                <div key={service} style={{ padding: '25px', border: '2px solid #ca8a04', borderRadius: '8px', textAlign: 'center' }}>
                                    <div style={{ fontSize: '36px', marginBottom: '15px' }}>🔧</div>
                                    <h3 style={{ marginBottom: '10px' }}>{service}</h3>
                                    <p style={{ color: '#666', fontSize: '14px' }}>Licensed & Insured</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                <div style={{ textAlign: 'center', padding: '40px', background: '#ca8a04', color: '#fff', position: 'sticky', bottom: 0, zIndex: 100, display: 'flex', justifyContent: 'center', gap: '12px' }}>
                    <button onClick={onBack} style={{ background: '#a16207', color: '#fff', border: 'none', padding: '10px 20px', cursor: 'pointer', borderRadius: '4px' }}>← Back</button>
                    <button onClick={onUse} style={{ background: '#fff', color: '#ca8a04', border: 'none', padding: '10px 24px', cursor: 'pointer', borderRadius: '4px', fontWeight: 'bold' }}>Use This Template</button>
                </div>
            </div>
        ),
        medical: (
            <div style={{ fontFamily: 'Arial, sans-serif', width: '100%' }}>
                <nav style={{ background: '#0891b2', padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ color: '#fff', fontSize: '24px', fontWeight: 'bold' }}>MedCare Clinic</div>
                    <div style={{ display: 'flex', gap: '30px' }}>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Services</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Doctors</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Patient Portal</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Contact</a>
                    </div>
                </nav>
                <header style={{ background: 'linear-gradient(rgba(8,145,178,0.85), rgba(8,145,178,0.85)), url(https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200) center/cover', backgroundSize: 'cover', backgroundPosition: 'center', height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', textAlign: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '52px', marginBottom: '20px' }}>Quality Care for Your Family</h1>
                        <p style={{ fontSize: '20px', marginBottom: '30px' }}>Board-certified physicians • Same-day appointments</p>
                        <button style={{ background: '#fff', color: '#0891b2', border: 'none', padding: '15px 40px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' }}>Book Appointment</button>
                    </div>
                </header>
                <section style={{ padding: '60px 40px', background: '#ecfeff' }}>
                    <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', textAlign: 'center' }}>
                        {['Primary Care', 'Pediatrics', 'Cardiology', 'Dermatology'].map(specialty => (
                            <div key={specialty} style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                                <div style={{ fontSize: '40px', marginBottom: '15px' }}>🩺</div>
                                <h3 style={{ color: '#0891b2' }}>{specialty}</h3>
                            </div>
                        ))}
                    </div>
                </section>
                <div style={{ textAlign: 'center', padding: '40px', background: '#0891b2', color: '#fff', position: 'sticky', bottom: 0, zIndex: 100, display: 'flex', justifyContent: 'center', gap: '12px' }}>
                    <button onClick={onBack} style={{ background: '#0e7490', color: '#fff', border: 'none', padding: '10px 20px', cursor: 'pointer', borderRadius: '4px' }}>← Back</button>
                    <button onClick={onUse} style={{ background: '#fff', color: '#0891b2', border: 'none', padding: '10px 24px', cursor: 'pointer', borderRadius: '4px', fontWeight: 'bold' }}>Use This Template</button>
                </div>
            </div>
        ),
        'junk-removal': (
            <div style={{ fontFamily: 'Arial, sans-serif', width: '100%' }}>
                <nav style={{ background: '#16a34a', padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ color: '#fff', fontSize: '24px', fontWeight: 'bold' }}>JunkAway Pro</div>
                    <div style={{ display: 'flex', gap: '30px' }}>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Services</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Pricing</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Areas Served</a>
                        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Get Quote</a>
                    </div>
                </nav>
                <header style={{ background: 'linear-gradient(rgba(22,163,74,0.85), rgba(22,163,74,0.85)), url(https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200) center/cover', backgroundSize: 'cover', backgroundPosition: 'center', height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', textAlign: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '52px', marginBottom: '20px' }}>We Haul Away Clutter</h1>
                        <p style={{ fontSize: '20px', marginBottom: '30px' }}>Fast, eco-friendly junk removal for homes and businesses</p>
                        <button style={{ background: '#fff', color: '#16a34a', border: 'none', padding: '15px 40px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' }}>Get Free Quote</button>
                    </div>
                </header>
                <section style={{ padding: '60px 40px', background: '#fff' }}>
                    <h2 style={{ textAlign: 'center', fontSize: '36px', marginBottom: '40px', color: '#16a34a' }}>What We Haul</h2>
                    <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }}>
                        {['Furniture', 'Appliances', 'Yard Waste', 'Electronics', 'Construction Debris', 'Office Cleanouts'].map(item => (
                            <div key={item} style={{ background: '#f0fdf4', padding: '30px', borderRadius: '8px', textAlign: 'center', border: '1px solid #16a34a' }}>
                                <div style={{ fontSize: '36px', marginBottom: '15px' }}>🗑️</div>
                                <h3 style={{ color: '#16a34a' }}>{item}</h3>
                            </div>
                        ))}
                    </div>
                </section>
                <div style={{ textAlign: 'center', padding: '40px', background: '#16a34a', color: '#fff', position: 'sticky', bottom: 0, zIndex: 100, display: 'flex', justifyContent: 'center', gap: '12px' }}>
                    <button onClick={onBack} style={{ background: '#14532d', color: '#fff', border: 'none', padding: '10px 20px', cursor: 'pointer', borderRadius: '4px' }}>← Back</button>
                    <button onClick={onUse} style={{ background: '#fff', color: '#16a34a', border: 'none', padding: '10px 24px', cursor: 'pointer', borderRadius: '4px', fontWeight: 'bold' }}>Use This Template</button>
                </div>
            </div>
        )
    };

    return templates[slug] || (
        <div style={{ padding: '100px 40px', textAlign: 'center', fontFamily: 'Arial, sans-serif', minHeight: '100vh', background: '#f5f5f5', width: '100%' }}>
            <h1>Template Preview</h1>
            <p>Template "{slug}" preview coming soon.</p>
            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '12px' }}>
                <button onClick={onBack} style={{ background: '#e5e7eb', color: '#1e293b', border: 'none', padding: '10px 20px', cursor: 'pointer', borderRadius: '4px' }}>← Back</button>
            </div>
        </div>
    );
}

export default PreviewPage;
