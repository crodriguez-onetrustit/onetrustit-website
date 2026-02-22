interface ToastProps {
    id: string;
    title: string;
    message: string;
    type: 'success' | 'error' | 'info';
}

function Toast({ title, type }: ToastProps) {
    const icon = type === 'success' ? 'check' : type === 'error' ? 'times' : 'info';

    return (
        <div className={`toast ${type}`}>
            <div className="toast-icon">
                <i className={`fas fa-${icon}`}></i>
            </div>
            <div className="toast-content">
                <div className="toast-title">{title}</div>
            </div>
        </div>
    );
}

export default Toast;
