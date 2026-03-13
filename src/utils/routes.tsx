import { createBrowserRouter, Navigate } from 'react-router-dom';
import AppLayout from '../AppLayout';
import Dashboard from '../pages/Dashboard';
import Documentation from '../pages/Documentation';
import Login from '../pages/Login';
import Pricing from '../pages/Pricing';
import Register from '../pages/Register';
import Services from '../pages/Services';
import NotFound from '../pages/NotFound';
import Home from '../pages/Home';

export const router = (
  isLoggedIn: boolean, 
  hotelNameSlug: string | null, 
  onLoginSuccess: (slug: string) => void, 
  onLogout: () => void
) => {
    
    const mainLayoutRoutes = [
        { path: '/', element: <Home /> },
        { path: '/services', element: <Services /> },
        { path: '/pricing', element: <Pricing /> },
        { path: '/documentation', element: <Documentation /> },
    ];
    
    return createBrowserRouter([
        {
            element: <AppLayout onLogout={onLogout} />,
            errorElement: <NotFound />,
            children: [
                ...mainLayoutRoutes,
                
                {
                    path: '/login',
                    element: isLoggedIn ? (
                        <Navigate to={`/${hotelNameSlug}/dashboard`} replace />
                    ) : (
                        <Login onLoginSuccess={onLoginSuccess} />
                    )
                },
                {
                    path: '/register',
                    element: <Register /> 
                },
            ]
        },
        
        {
            path: `/:hotelName/dashboard`,
            element: isLoggedIn ? (
                <Dashboard view="overview" onLogout={onLogout} />
            ) : (
                <Navigate to="/login" replace />
            )
        },
        {
            path: `/:hotelName/dashboard/profile`,
            element: isLoggedIn ? (
                <Dashboard view="profile" onLogout={onLogout} />
            ) : (
                <Navigate to="/login" replace />
            )
        },
        {
            path: `/:hotelName/dashboard/guests`,
            element: isLoggedIn ? (
                <Dashboard view="guests" onLogout={onLogout} />
            ) : (
                <Navigate to="/login" replace />
            )
        },
        {
            path: `/:hotelName/dashboard/billing`,
            element: isLoggedIn ? (
                <Dashboard view="billing" onLogout={onLogout} />
            ) : (
                <Navigate to="/login" replace />
            )
        },
        {
            path: `/:hotelName/dashboard/reports`,
            element: isLoggedIn ? (
                <Dashboard view="reports" onLogout={onLogout} /> 
            ) : (
                <Navigate to="/login" replace />
            )
        },
        {
            path: '*',
            element: <NotFound />
        }
    ]);
};