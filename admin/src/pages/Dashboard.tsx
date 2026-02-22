import { useNavigate } from 'react-router-dom';

interface Stats {
    liveSites: number;
    clients: number;
    leads: number;
    templates: number;
}

interface Activity {
    id: string;
    text: string;
    time: string;
    icon: string;
    color: string;
}

interface DashboardProps {
    stats: Stats;
    activity: Activity[];
}

function Dashboard({ stats, activity }: DashboardProps) {
    const navigate = useNavigate();

    return (
        <div className="content page-section active">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Dashboard</h1>
                    <p className="page-subtitle">Quick overview of your web design studio</p>
                </div>
            </div>
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon purple">
                        <i className="fas fa-globe"></i>
                    </div>
                    <div className="stat-value">{stats.liveSites}</div>
                    <div className="stat-label">Live Sites</div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon green">
                        <i className="fas fa-users"></i>
                    </div>
                    <div className="stat-value">{stats.clients}</div>
                    <div className="stat-label">Clients</div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon orange">
                        <i className="fas fa-envelope"></i>
                    </div>
                    <div className="stat-value">{stats.leads}</div>
                    <div className="stat-label">Leads</div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon purple">
                        <i className="fas fa-layer-group"></i>
                    </div>
                    <div className="stat-value">{stats.templates}</div>
                    <div className="stat-label">Templates</div>
                </div>
            </div>
            <div className="quick-actions">
                <button className="quick-btn" onClick={() => navigate('/templates')}>
                    <i className="fas fa-plus"></i>
                    <span>New Site</span>
                </button>
                <button className="quick-btn" onClick={() => navigate('/clients')}>
                    <i className="fas fa-user-plus"></i>
                    <span>Add Client</span>
                </button>
                <button className="quick-btn" onClick={() => navigate('/leads')}>
                    <i className="fas fa-user-plus"></i>
                    <span>Add Lead</span>
                </button>
            </div>
            <div className="grid-2">
                <div className="card">
                    <div className="card-header">
                        <h3 className="card-title">Live Sites</h3>
                    </div>
                    <div className="card-body" id="live-sites">
                        {stats.liveSites === 0 ? (
                            <div className="empty-state">No live sites yet</div>
                        ) : (
                            <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                                {stats.liveSites} site{stats.liveSites !== 1 ? 's' : ''} currently live
                            </div>
                        )}
                    </div>
                </div>
                <div className="card">
                    <div className="card-header">
                        <h3 className="card-title">Recent Activity</h3>
                    </div>
                    <div className="card-body" id="activity-feed">
                        {activity.map(item => (
                            <div key={item.id} className="activity-item">
                                <div className={`activity-icon ${item.color}`}>
                                    <i className={`fas fa-${item.icon}`}></i>
                                </div>
                                <div>
                                    <div className="activity-text">{item.text}</div>
                                    <div className="activity-time">{item.time}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
