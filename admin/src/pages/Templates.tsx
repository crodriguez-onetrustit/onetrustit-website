import { useState, useEffect } from 'react';

interface Template {
    id: string;
    name: string;
    slug: string;
    category: string;
    description: string;
    icon: string;
    color: string;
    features: string[];
}

interface TemplatesProps {
    showToast: (title: string, message: string, type: 'success' | 'error' | 'info') => void;
}

function Templates({ showToast }: TemplatesProps) {
    const [templates, setTemplates] = useState<Template[]>([]);

    useEffect(() => {
        fetchTemplates();
    }, []);

    const fetchTemplates = async () => {
        try {
            const res = await fetch('/api/templates');
            const data = await res.json();
            const parsed = data.map((t: any) => ({
                ...t,
                features: typeof t.features === 'string' ? JSON.parse(t.features) : t.features
            }));
            setTemplates(parsed);
        } catch (error) {
            console.error('Failed to fetch templates:', error);
        }
    };

    const darkenColor = (hex: string, percent: number) => {
        const num = parseInt(hex.replace('#', ''), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.min(255, Math.max(0, (num >> 16) + amt));
        const G = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amt));
        const B = Math.min(255, Math.max(0, (num & 0x0000FF) + amt));
        return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
    };

    const handlePreview = (template: Template) => {
        const previewUrl = `http://127.0.0.1:5173/preview/${template.slug}`;
        console.log('[Templates] Preview template:', template.name, 'URL:', previewUrl);
        window.open(previewUrl, '_blank');
    };

    return (
        <div className="content page-section active">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Templates</h1>
                    <p className="page-subtitle">Choose a template to start a new site</p>
                </div>
            </div>
            <div className="grid-3">
                {templates.map(template => (
                    <div key={template.id} className="template-card">
                        <div
                            className="template-preview"
                            style={{ background: `linear-gradient(135deg, ${template.color}, ${darkenColor(template.color, 20)})` }}
                        >
                            <i className={`fas fa-${template.icon}`}></i>
                            <span className="badge">{template.category}</span>
                        </div>
                        <div className="template-info">
                            <h3 className="template-name">{template.name}</h3>
                            <p className="template-category">{template.features.join(' • ')}</p>
                            <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                                <button className="btn btn-secondary" style={{ flex: 1, padding: '10px' }} onClick={() => handlePreview(template)}>
                                    <i className="fas fa-eye"></i> Preview
                                </button>
                                <button className="btn btn-primary" style={{ flex: 1, padding: '10px' }}>
                                    <i className="fas fa-plus"></i> Use
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Templates;
