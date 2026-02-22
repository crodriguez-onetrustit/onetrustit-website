interface HeaderProps {
    breadcrumb: string;
    user: { name: string; email: string } | null;
}

function Header({ breadcrumb, user }: HeaderProps) {
    const initials = user?.name?.split(' ').map(n => n[0]).join('') || 'JD';

    return (
        <header className="header">
            <div className="breadcrumb">
                <span>{breadcrumb}</span>
            </div>
            <div className="user-avatar">
                {initials}
            </div>
        </header>
    );
}

export default Header;
