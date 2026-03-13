import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './pages/Navbar'; 
import Footer from './pages/Footer';

interface AppLayoutProps {
  onLogout: () => void;
}

const checkAuthStatus = (): boolean => {
    return !!localStorage.getItem('accessToken');
};

const getPageId = (pathname: string) => {
    if (pathname === '/') return 'home';
    if (pathname.startsWith('/services')) return 'services';
    if (pathname.startsWith('/pricing')) return 'pricing';
    if (pathname.startsWith('/register')) return 'register';
    if (pathname.startsWith('/login')) return 'login';
    if (pathname.startsWith('/documentation')) return 'documentation';
    return 'other'; 
};

export default function AppLayout({ onLogout }: AppLayoutProps) {
    const location = useLocation();
    const currentPage = getPageId(location.pathname);
    const isLoggedIn = checkAuthStatus();

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar currentPage={currentPage} isLoggedIn={isLoggedIn} hotelNameSlug={null} /> 
            
            <main className="flex-grow">
                <Outlet /> 
            </main>
            
            <Footer />
        </div>
    );
}