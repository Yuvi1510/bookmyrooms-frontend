import NavBar from "../common/NavBar";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Compass,
  Heart,
  Luggage,
  Menu,
  X,
  House,
  BedDouble,
  CalendarCheck,
  UserRound,
} from 'lucide-react';


const links = [
  ['/', Compass, 'Explore'],
  ['/wishlist', Heart, 'Wishlist'],
  ['/trips', Luggage, 'My trips'],
];

const GuestNavbar = () => {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const hosting = pathname.startsWith('/host') || pathname === '/admin';

    const NAV_ITEMS = hosting
    ? [
        ['/host', House, 'Listings'],
        ['/host/listings/new', BedDouble, 'Add listing'],
        ['/host/bookings', CalendarCheck, 'Bookings'],
      ]
    : links;


    return (
      <></>
        // <NavBar navItems={NAV_ITEMS} userName="Y" onSwitchToTraveling={() => navigate("/host")}/>
    );
}

export default GuestNavbar;