import { useState, useEffect, ReactNode } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Sites from './pages/Sites';
import Templates from './pages/Templates';
import Clients from './pages/Clients';
import Leads from './pages/Leads';
import PreviewPage from './pages/PreviewPage';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Toast from './components/Toast';
import DebugPanel from './components/DebugPanel';

type Page = 'dashboard' | 'sites' | 'templates' | 'clients' | 'leads';

interface Activity {
    id: string;
    text: string;
    time: string;
    icon: string;
    color: string;
}

interface Stats {
    liveSites: number;
    clients: number;
    leads: number;
    templates: number;
}

interface User {
    id: string;
    email: string;
    name: string;
    role: string;
}

interface ToastMessage {
    id: string;
    title: string;
    message: string;
    type: 'success' | 'error' | 'info';
}

function App() {
    const [currentPage, setCurrentPage] = useState<Page>('dashboard');
    const [stats, setStats] = useState<Stats>({ liveSites: 0, clients: 0, leads: 0, templates: 0 });
    const [activity, setActivity] = useState<Activity[]>([]);
    const [user, setUser] = useState<User | null>(null);
    const [toasts, setToasts] = useState<ToastMessage[]>([]);
    const [breadcrumb, setBreadcrumb] = useState('Dashboard');

    useEffect(() => {
        fetchStats();
        fetchActivity();
        fetchUser();
    }, []);

    useEffect(() => {
        const names: Record<Page, string> = {
            dashboard: 'Dashboard',
            sites: 'My Sites',
            templates: 'Templates',
            clients: 'Clients',
            leads: 'Leads'
        };
        setBreadcrumb(names[currentPage]);
    }, [currentPage]);

    const fetchStats = async () => {
        try {
            const res = await fetch('/api/stats');
            const data = await res.json();
            setStats(data);
        } catch (error) {
            console.error('Failed to fetch stats:', error);
        }
    };

    const fetchActivity = async () => {
        try {
            const res = await fetch('/api/activity');
            const data = await res.json();
            setActivity(data);
        } catch (error) {
            console.error('Failed to fetch activity:', error);
        }
    };

    const fetchUser = async () => {
        try {
            const res = await fetch('/api/users/me');
            const data = await res.json();
            setUser(data);
        } catch (error) {
            console.error('Failed to fetch user:', error);
        }
    };

    const showToast = (title: string, message: string, type: 'success' | 'error' | 'info' = 'success') => {
        const id = Date.now().toString();
        setToasts(prev => [...prev, { id, title, message, type }]);
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 3000);
    };

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/preview/:slug" element={<PreviewPage showToast={showToast} />} />
                <Route path="*" element={
                    <div className="app-layout">
                        <Sidebar />
                        <main className="main-content">
                            <Header breadcrumb={breadcrumb} user={user} />
                            <Routes>
                                <Route path="/" element={<Dashboard stats={stats} activity={activity} />} />
                                <Route path="/sites" element={<Sites showToast={showToast} onRefresh={fetchStats} />} />
                                <Route path="/templates" element={<Templates showToast={showToast} />} />
                                <Route path="/clients" element={<Clients showToast={showToast} onRefresh={fetchStats} />} />
                                <Route path="/leads" element={<Leads showToast={showToast} />} />
                            </Routes>
                        </main>
                        <div id="toast-container">
                            {toasts.map(toast => (
                                <Toast key={toast.id} {...toast} />
                            ))}
                        </div>
                        <DebugPanel apiUrl="http://localhost:3001" />
                    </div>
                } />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
