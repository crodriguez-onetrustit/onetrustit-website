export const templates = [
    { id: 'restaurant', name: 'Restaurant', category: 'Food & Beverage', icon: 'utensils', color: '#c2410c', features: ['Menu', 'Reservations', 'Gallery'] },
    { id: 'legal', name: 'Legal', category: 'Professional', icon: 'gavel', color: '#1e3a5f', features: ['Attorneys', 'Practice Areas'] },
    { id: 'wellness', name: 'Wellness', category: 'Healthcare', icon: 'spa', color: '#059669', features: ['Booking', 'Treatments'] },
    { id: 'tech', name: 'Tech Startup', category: 'Technology', icon: 'rocket', color: '#6366f1', features: ['Product', 'Pricing'] },
    { id: 'realestate', name: 'Real Estate', category: 'Property', icon: 'home', color: '#0369a1', features: ['Listings', 'Agents'] },
    { id: 'fitness', name: 'Fitness', category: 'Health', icon: 'dumbbell', color: '#dc2626', features: ['Classes', 'Membership'] },
    { id: 'homeservices', name: 'Home Services', category: 'Service Business', icon: 'wrench', color: '#ca8a04', features: ['Booking', 'Quotes'] },
    { id: 'medical', name: 'Medical', category: 'Healthcare', icon: 'heart-pulse', color: '#0891b2', features: ['Appointments', 'Patient Portal'] },
    { id: 'junk-removal', name: 'Junk Removal', category: 'Service Business', icon: 'trash', color: '#16a34a', features: ['Residential', 'Commercial', 'Eco-Friendly'] }
];

export const clients = [
    { id: 1, name: 'Anthony Rodriguez', company: 'Tony & A Enterprises LLC', email: 'tony@tonyandaenterprisellc.net', phone: '(914) 755-8141', siteId: 1 },
    { id: 2, name: 'Blue Horizon Team', company: 'Blue Horizon Landscapes LLC', email: 'info@bluehorizonlandscapes.com', phone: '(914) 755-8141', siteId: 2 }
];

export const sites = [
    { id: 1, name: 'Tony & A Enterprises', clientId: 1, template: 'restaurant', domain: 'tonyandaenterprisellc.net', url: 'https://tonyandaenterprisellc.net', status: 'live', color: '#c2410c', created: '2024-12-15' },
    { id: 2, name: 'Blue Horizon Landscapes', clientId: 2, template: 'tech', domain: 'bluehorizonlandscapes.com', url: 'https://bluehorizonlandscapes.com', status: 'live', color: '#6366f1', created: '2024-12-20' }
];

export const leads = [
    { id: 1, name: 'Sarah Williams', company: 'Williams Consulting', email: 'sarah@williams.com', source: 'Website', interest: 'Restaurant', status: 'new' },
    { id: 2, name: 'Michael Chen', company: 'Tech Startup Inc', email: 'michael@techstartup.com', source: 'Referral', interest: 'Tech', status: 'qualified' }
];

export const activity = [
    { text: 'Site updated for Tony & A Enterprises', time: '2h ago', icon: 'globe', color: 'green' },
    { text: 'SSL renewed for tonyandaenterprisellc.net', time: '5h ago', icon: 'lock', color: 'purple' },
    { text: 'New lead from website inquiry', time: '1d ago', icon: 'envelope', color: 'orange' }
];

export function darkenColor(hex, percent) {
    const num = parseInt(hex.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.min(255, Math.max(0, (num >> 16) + amt));
    const G = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amt));
    const B = Math.min(255, Math.max(0, (num & 0x0000FF) + amt));
    return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
}

export function getClient(id) {
    return clients.find(c => c.id === id);
}

export function getSite(id) {
    return sites.find(s => s.id === id);
}

export function getTemplate(id) {
    return templates.find(t => t.id === id);
}
