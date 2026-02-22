import { useState, useEffect } from 'react';

interface Client {
    id: string;
    name: string;
    company: string;
    email: string;
    phone: string;
    site?: { domain: string; url: string };
}

interface ClientsProps {
    showToast: (title: string, message: string, type: 'success' | 'error' | 'info') => void;
    onRefresh: () => void;
}

function Clients({ showToast, onRefresh }: ClientsProps) {
    const [clients, setClients] = useState<Client[]>([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        phone: ''
    });

    useEffect(() => {
        fetchClients();
    }, []);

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
            const res = await fetch('/api/clients', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                showToast('Success', 'Client added successfully!', 'success');
                setShowModal(false);
                setFormData({ name: '', company: '', email: '', phone: '' });
                fetchClients();
                onRefresh();
            } else {
                const error = await res.json();
                showToast('Error', error.error || 'Failed to add client', 'error');
            }
        } catch (error) {
            showToast('Error', 'Failed to add client', 'error');
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Delete this client? Their site will also be removed.')) return;
        try {
            await fetch(`/api/clients/${id}`, { method: 'DELETE' });
            showToast('Success', 'Client deleted', 'success');
            fetchClients();
            onRefresh();
        } catch (error) {
            showToast('Error', 'Failed to delete client', 'error');
        }
    };

    return (
        <div className="content page-section active">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Clients</h1>
                    <p className="page-subtitle">Manage your client list</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    <i className="fas fa-plus"></i>
                    Add Client
                </button>
            </div>
            <div className="card">
                <div className="card-body">
                    {clients.length === 0 ? (
                        <div className="empty-state">No clients yet. Add your first client!</div>
                    ) : (
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Company</th>
                                    <th>Email</th>
                                    <th>Site</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {clients.map(client => (
                                    <tr key={client.id}>
                                        <td><strong>{client.name}</strong></td>
                                        <td>{client.company}</td>
                                        <td>{client.email}</td>
                                        <td>
                                            {client.site ? (
                                                <a href={client.site.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)' }}>
                                                    {client.site.domain}
                                                </a>
                                            ) : '-'}
                                        </td>
                                        <td>
                                            <div className="actions">
                                                <button className="action-btn" title="View" onClick={() => alert(`${client.name}\n${client.company}\n${client.email}\n${client.phone}`)}>
                                                    <i className="fas fa-eye"></i>
                                                </button>
                                                <button className="action-btn danger" title="Delete" onClick={() => handleDelete(client.id)}>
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
                        <h3 className="modal-title">Add Client</h3>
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
                                    <label className="form-label">Company</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        value={formData.company}
                                        onChange={e => setFormData({ ...formData, company: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="form-row">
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
                                <div className="form-group">
                                    <label className="form-label">Phone</label>
                                    <input
                                        type="tel"
                                        className="form-input"
                                        value={formData.phone}
                                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                                Cancel
                            </button>
                            <button type="submit" className="btn btn-primary">
                                Save Client
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Clients;
