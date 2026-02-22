import { useState, useEffect, useRef } from 'react';

interface LogEntry {
    id: number;
    timestamp: string;
    category: string;
    message: string;
    data?: any;
}

interface DebugPanelProps {
    apiUrl: string;
}

function DebugPanel({ apiUrl }: DebugPanelProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [logs, setLogs] = useState<LogEntry[]>([]);
    const [isRecording, setIsRecording] = useState(true);
    const logIdRef = useRef(0);

    useEffect(() => {
        if (!isRecording) return;

        const originalConsoleLog = console.log;
        const originalConsoleError = console.error;
        const originalConsoleWarn = console.warn;

        console.log = (...args) => {
            addLog('LOG', args);
            originalConsoleLog.apply(console, args);
        };

        console.error = (...args) => {
            addLog('ERROR', args);
            originalConsoleError.apply(console, args);
        };

        console.warn = (...args) => {
            addLog('WARN', args);
            originalConsoleWarn.apply(console, args);
        };

        return () => {
            console.log = originalConsoleLog;
            console.error = originalConsoleError;
            console.warn = originalConsoleWarn;
        };
    }, [isRecording]);

    const addLog = (category: string, args: any[]) => {
        const message = args.map(arg => 
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' ');
        
        setLogs(prev => [...prev.slice(-99), {
            id: logIdRef.current++,
            timestamp: new Date().toLocaleTimeString(),
            category,
            message,
            data: args.find(arg => typeof arg === 'object' && arg !== null)
        }]);
    };

    const testApiConnection = async () => {
        console.log('[Debug] Testing API connection to:', apiUrl);
        try {
            const start = Date.now();
            const res = await fetch(`${apiUrl}/health`);
            const data = await res.json();
            const duration = Date.now() - start;
            console.log('[Debug] API response:', data, `(${duration}ms)`);
            addLog('API', [`Health check: ${JSON.stringify(data)} (${duration}ms)`]);
        } catch (error) {
            console.error('[Debug] API error:', error);
            addLog('ERROR', ['API connection failed:', error]);
        }
    };

    const testFetchSites = async () => {
        console.log('[Debug] Fetching sites...');
        try {
            const res = await fetch(`${apiUrl}/sites`);
            const sites = await res.json();
            console.log('[Debug] Sites:', sites);
            addLog('API', [`Sites: ${sites.length} found`, sites]);
        } catch (error) {
            console.error('[Debug] Fetch sites error:', error);
            addLog('ERROR', ['Failed to fetch sites:', error]);
        }
    };

    const clearLogs = () => {
        setLogs([]);
        console.log('[Debug] Logs cleared');
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                style={{
                    position: 'fixed',
                    bottom: '20px',
                    right: '20px',
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: '#ef4444',
                    color: 'white',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '20px',
                    zIndex: 9999,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
                }}
                title="Open Debug Panel"
            >
                🐛
            </button>
        );
    }

    return (
        <div style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            width: '400px',
            maxHeight: '500px',
            background: '#1e293b',
            borderRadius: '12px',
            color: 'white',
            zIndex: 9999,
            boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column'
        }}>
            <div style={{
                padding: '12px 16px',
                background: '#0f172a',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid #334155'
            }}>
                <span style={{ fontWeight: 600, fontSize: '14px' }}>🐛 Debug Panel</span>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                        onClick={() => setIsRecording(!isRecording)}
                        style={{
                            padding: '4px 8px',
                            background: isRecording ? '#10b981' : '#ef4444',
                            border: 'none',
                            borderRadius: '4px',
                            color: 'white',
                            cursor: 'pointer',
                            fontSize: '11px'
                        }}
                    >
                        {isRecording ? '● Rec' : '○ Stop'}
                    </button>
                    <button
                        onClick={testApiConnection}
                        style={{
                            padding: '4px 8px',
                            background: '#6366f1',
                            border: 'none',
                            borderRadius: '4px',
                            color: 'white',
                            cursor: 'pointer',
                            fontSize: '11px'
                        }}
                    >
                        API
                    </button>
                    <button
                        onClick={testFetchSites}
                        style={{
                            padding: '4px 8px',
                            background: '#0891b2',
                            border: 'none',
                            borderRadius: '4px',
                            color: 'white',
                            cursor: 'pointer',
                            fontSize: '11px'
                        }}
                    >
                        Sites
                    </button>
                    <button
                        onClick={clearLogs}
                        style={{
                            padding: '4px 8px',
                            background: '#64748b',
                            border: 'none',
                            borderRadius: '4px',
                            color: 'white',
                            cursor: 'pointer',
                            fontSize: '11px'
                        }}
                    >
                        Clear
                    </button>
                    <button
                        onClick={() => setIsOpen(false)}
                        style={{
                            padding: '4px 8px',
                            background: 'transparent',
                            border: '1px solid #64748b',
                            borderRadius: '4px',
                            color: '#94a3b8',
                            cursor: 'pointer',
                            fontSize: '11px'
                        }}
                    >
                        ✕
                    </button>
                </div>
            </div>
            
            <div style={{
                flex: 1,
                overflow: 'auto',
                padding: '8px',
                fontFamily: 'monospace',
                fontSize: '11px'
            }}>
                {logs.length === 0 ? (
                    <div style={{ color: '#64748b', textAlign: 'center', padding: '20px' }}>
                        Click buttons in the app to see logs...
                    </div>
                ) : (
                    logs.map(log => (
                        <div key={log.id} style={{
                            padding: '4px 8px',
                            borderBottom: '1px solid #334155',
                            fontSize: '11px'
                        }}>
                            <span style={{ color: '#64748b' }}>[{log.timestamp}]</span>
                            <span style={{
                                color: log.category === 'ERROR' ? '#ef4444' : 
                                       log.category === 'WARN' ? '#f59e0b' : 
                                       log.category === 'API' ? '#22d3ee' : '#10b981',
                                fontWeight: 600,
                                marginLeft: '8px'
                            }}>
                                {log.category}
                            </span>
                            <span style={{ color: '#e2e8f0', marginLeft: '8px' }}>{log.message}</span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default DebugPanel;
