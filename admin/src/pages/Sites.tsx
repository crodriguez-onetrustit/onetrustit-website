import { useState, useEffect } from 'react';

interface Site {
    id: string;
    name: string;
    client_id: string;
    client_name: string;
    client_company: string;
    template: string;
    tier: string;
    domain: string;
    url: string;
    status: string;
    color: string;
}

interface SitesProps {
    showToast: (title: string, message: string, type: 'success' | 'error' | 'info') => void;
    onRefresh: () => void;
}

function Sites({ showToast, onRefresh }: SitesProps) {
    const [sites, setSites] = useState<Site[]>([]);
    const [showModal, setShowModal] = useState(false);
    const [clients, setClients] = useState<{ id: string; name: string; company: string }[]>([]);
    const [formData, setFormData] = useState({
        client_id: '',
        name: '',
        template: 'restaurant',
        tier: 'starter',
        domain: ''
    });

    useEffect(() => {
        fetchSites();
        fetchClients();
    }, []);

    const fetchSites = async () => {
        try {
            const res = await fetch('/api/sites');
            const data = await res.json();
            setSites(data);
        } catch (error) {
            console.error('Failed to fetch sites:', error);
        }
    };

    const fetchClients = async () => {
        try {
            const res = await fetch('/api/clients');
            const data = await res.json();
            setClients(data);
        } catch (error) {
            console.error('Failed to fetch clients:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch('/api/sites', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                showToast('Success', 'Site created successfully!', 'success');
                setShowModal(false);
                setFormData({ client_id: '', name: '', template: 'restaurant', tier: 'starter', domain: '' });
                fetchSites();
                onRefresh();
            } else {
                showToast('Error', 'Failed to create site', 'error');
            }
        } catch (error) {
            showToast('Error', 'Failed to create site', 'error');
        }
    };

    const handleDelete = async (id: string) => {
        console.log('[Sites] Delete site:', id);
        if (!confirm('Delete this site?')) {
            console.log('[Sites] Delete cancelled');
            return;
        }
        try {
            console.log('[Sites] Sending DELETE request for site:', id);
            await fetch(`/api/sites/${id}`, { method: 'DELETE' });
            console.log('[Sites] Site deleted successfully');
            showToast('Success', 'Site deleted', 'success');
            fetchSites();
            onRefresh();
        } catch (error) {
            console.error('[Sites] Failed to delete site:', error);
            showToast('Error', 'Failed to delete site', 'error');
        }
    };

    const handlePreview = (site: Site) => {
        console.log('[Sites] Preview site:', site.name, 'URL:', site.url);
        if (site.url) {
            console.log('[Sites] Opening URL in new tab:', site.url);
            window.open(site.url, '_blank');
        } else {
            console.warn('[Sites] No URL found for site:', site);
            showToast('Info', 'No URL configured for this site', 'info');
        }
    };

    return (
        <div className="content page-section active">
            <div className="page-header">
                <div>
                    <h1 className="page-title">My Sites</h1>
                    <p className="page-subtitle">All your client websites</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    <i className="fas fa-plus"></i>
                    New Site
                </button>
            </div>
            <div className="card">
                <div className="card-body">
                    {sites.length === 0 ? (
                        <div className="empty-state">No sites yet. Create your first site from a template!</div>
                    ) : (
                        sites.map(site => (
                            <div key={site.id} className="site-card" style={{ marginBottom: '12px' }}>
                                <div className="site-icon" style={{ background: site.color }}>
                                    <i className="fas fa-globe"></i>
                                </div>
                                <div className="site-info">
                                    <div className="site-name">{site.name}</div>
                                    <div className="site-domain">{site.domain}</div>
                                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
                                        <span style={{ background: 'var(--bg)', padding: '2px 8px', borderRadius: '4px' }}>
                                            {site.tier}
                                        </span>
                                    </div>
                                </div>
                                <span className={`site-status status ${site.status}`}>{site.status}</span>
                                <div className="actions">
                                    <button className="action-btn" title="Preview" onClick={() => handlePreview(site)}>
                                        <i className="fas fa-external-link-alt"></i>
                                    </button>
                                    <button className="action-btn danger" title="Delete" onClick={() => handleDelete(site.id)}>
                                        <i className="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            <div className={`modal-overlay ${showModal ? 'active' : ''}`}>
                <div className="modal">
                    <div className="modal-header">
                        <h3 className="modal-title">Create New Site</h3>
                        <button className="modal-close" onClick={() => setShowModal(false)}>&times;</button>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="modal-body">
                            <div className="form-group">
                                <label className="form-label">Client</label>
                                <select
                                    className="form-select"
                                    value={formData.client_id}
                                    onChange={e => setFormData({ ...formData, client_id: e.target.value })}
                                    required
                                >
                                    <option value="">Select a client</option>
                                    {clients.map(client => (
                                        <option key={client.id} value={client.id}>
                                            {client.name} - {client.company}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Site Name</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="e.g., Tony & A Enterprises"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Template</label>
                                <select
                                    className="form-select"
                                    value={formData.template}
                                    onChange={e => setFormData({ ...formData, template: e.target.value })}
                                >
                                    <option value="restaurant">Restaurant</option>
                                    <option value="legal">Legal</option>
                                    <option value="wellness">Wellness</option>
                                    <option value="tech">Tech Startup</option>
                                    <option value="realestate">Real Estate</option>
                                    <option value="fitness">Fitness</option>
                                    <option value="homeservices">Home Services</option>
                                    <option value="medical">Medical</option>
                                    <option value="junk-removal">Junk Removal</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Tier</label>
                                <select
                                    className="form-select"
                                    value={formData.tier}
                                    onChange={e => setFormData({ ...formData, tier: e.target.value })}
                                >
                                    <option value="starter">Starter ($299) - Basic 5-page site</option>
                                    <option value="professional">Professional ($799) - 10 pages with CMS</option>
                                    <option value="enterprise">Enterprise ($2,499) - Full e-commerce + API</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Custom Domain (optional)</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="e.g., clientbusiness.com"
                                    value={formData.domain}
                                    onChange={e => setFormData({ ...formData, domain: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                                Cancel
                            </button>
                            <button type="submit" className="btn btn-primary">
                                Create Site
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Sites;
