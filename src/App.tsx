import { useState, useEffect, useCallback, useMemo } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './utils/routes';


export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [hotelNameSlug, setHotelNameSlug] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    const hotelInfo = localStorage.getItem('hotelInfo');
    
    if (token && hotelInfo) {
      try {
        const hotel = JSON.parse(hotelInfo);
        const slug = hotel.hotel_name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
        setHotelNameSlug(slug);
        setIsLoggedIn(true);
      } catch (e) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('hotelInfo');
        setIsLoggedIn(false);
        setHotelNameSlug(null);
      }
    }
  }, []);
  const handleLoginSuccess = useCallback((slug: string) => {
    setIsLoggedIn(true);
    setHotelNameSlug(slug);
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('hotelInfo');
    setIsLoggedIn(false);
    setHotelNameSlug(null);
  }, []);

  const appRouter = useMemo(() => 
    router(isLoggedIn, hotelNameSlug, handleLoginSuccess, handleLogout),
    [isLoggedIn, hotelNameSlug, handleLoginSuccess, handleLogout]
  );
  
  return (
    <RouterProvider router={appRouter} />
  );
}