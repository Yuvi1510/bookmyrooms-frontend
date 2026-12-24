import React from 'react'
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { Compass, Heart, Luggage, House, BedDouble, CalendarCheck } from 'lucide-react';
import NavBar from './components/common/NavBar';
import { useState } from 'react';
import Footer from './components/common/Footer';


const links = [
  ['/', Compass, 'Explore'],
  ['/wishlist', Heart, 'Wishlist'],
  ['/trips', Luggage, 'My trips'],
];

const MainLayout = ({ children }) => {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const hosting = pathname.startsWith('/host') || pathname === '/admin';

    const [user, setUser] = useState(null);

    const NAV_ITEMS = hosting
    ? [
        ['/host', House, 'Listings'],
        ['/host/listings/new', BedDouble, 'Add listing'],
        ['/host/bookings', CalendarCheck, 'Bookings'],
      ]
    : links;

  return (
    <>
    <NavBar navItems={NAV_ITEMS}  userName={user?.fullName} />
    <div className="pt-1 min-h-screen">
      <Outlet />
    </div>
    <Footer />
    </>
    )
}

export default MainLayout;




