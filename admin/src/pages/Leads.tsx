import { useState, useEffect } from 'react';

interface Lead {
    id: string;
    name: string;
    company: string;
    email: string;
    phone: string;
    source: string;
    interest: string;
    status: string;
}

interface LeadStats {
    new: number;
    qualified: number;
}

interface LeadsProps {
    showToast: (title: string, message: string, type: 'success' | 'error' | 'info') => void;
}

function Leads({ showToast }: LeadsProps) {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [stats, setStats] = useState<LeadStats>({ new: 0, qualified: 0 });
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        phone: '',
        source: 'Website',
        interest: ''
    });

    useEffect(() => {
        fetchLeads();
        fetchStats();
    }, []);

    const fetchLeads = async () => {
        try {
            const res = await fetch('/api/leads');
            const data = await res.json();
            setLeads(data);
        } catch (error) {
            console.error('Failed to fetch leads:', error);
        }
    };

    const fetchStats = async () => {
        try {
            const res = await fetch('/api/leads/stats');
            const data = await res.json();
            setStats(data);
        } catch (error) {
            console.error('Failed to fetch lead stats:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch('/api/leads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                showToast('Success', 'Lead added successfully!', 'success');
                setShowModal(false);
                setFormData({ name: '', company: '', email: '', phone: '', source: 'Website', interest: '' });
                fetchLeads();
                fetchStats();
            } else {
                showToast('Error', 'Failed to add lead', 'error');
            }
        } catch (error) {
            showToast('Error', 'Failed to add lead', 'error');
        }
    };

    const handleStatusChange = async (id: string, status: string) => {
        try {
            await fetch(`/api/leads/${id}/status`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });
            fetchLeads();
            fetchStats();
        } catch (error) {
            showToast('Error', 'Failed to update lead', 'error');
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Delete this lead?')) return;
        try {
            await fetch(`/api/leads/${id}`, { method: 'DELETE' });
            showToast('Success', 'Lead deleted', 'success');
            fetchLeads();
            fetchStats();
        } catch (error) {
            showToast('Error', 'Failed to delete lead', 'error');
        }
    };

    const handleEmail = (lead: Lead) => {
        window.location.href = `mailto:${lead.email}`;
    };

    return (
        <div className="content page-section active">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Leads</h1>
                    <p className="page-subtitle">Potential clients</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    <i className="fas fa-plus"></i>
                    Add Lead
                </button>
            </div>
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon orange">
                        <i className="fas fa-envelope"></i>
                    </div>
                    <div className="stat-value">{stats.new}</div>
                    <div className="stat-label">New</div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon green">
                        <i className="fas fa-check"></i>
                    </div>
                    <div className="stat-value">{stats.qualified}</div>
                    <div className="stat-label">Qualified</div>
                </div>
            </div>
            <div className="card">
                <div className="card-body">
                    {leads.length === 0 ? (
                        <div className="empty-state">No leads yet. Add your first lead!</div>
                    ) : (
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Company</th>
                                    <th>Source</th>
                                    <th>Interest</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {leads.map(lead => (
                                    <tr key={lead.id}>
                                        <td><strong>{lead.name}</strong></td>
                                        <td>{lead.company}</td>
                                        <td>{lead.source}</td>
                                        <td>{lead.interest}</td>
                                        <td>
                                            <span className={`status ${lead.status}`}>{lead.status}</span>
                                        </td>
                                        <td>
                                            <div className="actions">
                                                <button
                                                    className="action-btn"
                                                    title="Qualify"
                                                    onClick={() => handleStatusChange(lead.id, 'qualified')}
                                                >
                                                    <i className="fas fa-check"></i>
                                                </button>
                                                <button className="action-btn" title="Email" onClick={() => handleEmail(lead)}>
                                                    <i className="fas fa-envelope"></i>
                                                </button>
                                                <button className="action-btn danger" title="Delete" onClick={() => handleDelete(lead.id)}>
                                                    <i className="fas fa-trash"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            <div className={`modal-overlay ${showModal ? 'active' : ''}`}>
                <div className="modal">
                    <div className="modal-header">
                        <h3 className="modal-title">Add Lead</h3>
                        <button className="modal-close" onClick={() => setShowModal(false)}>&times;</button>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="modal-body">
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Name *</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Email *</label>
                                    <input
                                        type="email"
                                        className="form-input"
                                        value={formData.email}
                                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Company</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={formData.company}
                                    onChange={e => setFormData({ ...formData, company: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Source</label>
                                <select
                                    className="form-select"
                                    value={formData.source}
                                    onChange={e => setFormData({ ...formData, source: e.target.value })}
                                >
                                    <option value="Website">Website</option>
                                    <option value="Referral">Referral</option>
                                    <option value="Social">Social Media</option>
                                    <option value="Advertisement">Advertisement</option>
                                </select>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                                Cancel
                            </button>
                            <button type="submit" className="btn btn-primary">
                                Save Lead
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Leads;
