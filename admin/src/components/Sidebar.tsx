import { useNavigate, useLocation } from 'react-router-dom';

interface SidebarProps {
    currentPage?: string;
}

function Sidebar({ currentPage }: SidebarProps) {
    const navigate = useNavigate();
    const location = useLocation();

    const getCurrentPage = () => {
        const path = location.pathname.split('/')[1] || 'dashboard';
        return path;
    };

    const activePage = currentPage || getCurrentPage();

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo">
                    <i className="fas fa-shield-alt"></i>
                    One Trust IT
                </div>
            </div>
            <nav className="sidebar-nav">
                <div className="nav-section">
                    <div className="nav-section-title">Studio</div>
                    <button
                        className={`nav-item ${activePage === 'dashboard' ? 'active' : ''}`}
                        onClick={() => navigate('/')}
                    >
                        <i className="fas fa-th-large"></i>
                        Dashboard
                    </button>
                    <button
                        className={`nav-item ${activePage === 'sites' ? 'active' : ''}`}
                        onClick={() => navigate('/sites')}
                    >
                        <i className="fas fa-globe"></i>
                        My Sites
                    </button>
                </div>
                <div className="nav-section">
                    <div className="nav-section-title">Create</div>
                    <button
                        className={`nav-item ${activePage === 'templates' ? 'active' : ''}`}
                        onClick={() => navigate('/templates')}
                    >
                        <i className="fas fa-layer-group"></i>
                        Templates
                    </button>
                    <button
                        className={`nav-item ${activePage === 'clients' ? 'active' : ''}`}
                        onClick={() => navigate('/clients')}
                    >
                        <i className="fas fa-users"></i>
                        Clients
                    </button>
                </div>
                <div className="nav-section">
                    <div className="nav-section-title">Manage</div>
                    <button
                        className={`nav-item ${activePage === 'leads' ? 'active' : ''}`}
                        onClick={() => navigate('/leads')}
                    >
                        <i className="fas fa-envelope-open-text"></i>
                        Leads
                    </button>
                </div>
            </nav>
        </aside>
    );
}

export default Sidebar;
