import { NavLink, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Compass, Heart, Luggage, House, BedDouble, CalendarCheck } from 'lucide-react';
import NavBar from '../common/NavBar';

const NAV_ITEMS = [
    ['/host', House, 'Listings'],
        ['/host/listings/new', BedDouble, 'Add listing'],
        ['/host/bookings', CalendarCheck, 'Bookings'],
];

const HostNavbar = ({ userName = 'Y', onSwitchToTraveling }) => {
    const navigate = useNavigate();

    const handleSwitchToTraveling = () => {
        if (onSwitchToTraveling) onSwitchToTraveling();
        else navigate('/');
    };

    return (
        // <nav className="w-full fixed top-0 z-10 bg-(--light-yellow) border-b border-(--line)">
        //     <div className="flex items-center justify-between px-6 h-16">
        //         {/* ---------- Left: Logo ---------- */}
        //         <p
        //             onClick={() => navigate('/host/listings')}
        //             className="flex items-center shrink-0 cursor-pointer gap-2" 
        //             aria-label="Host home"
        //         >
        //             <span className="text-(--dark-pink) text-2xl font-bold tracking-tight">
        //                 BookMyRooms
        //             </span>
        //         </p>

        //         {/* ---------- Center: Nav Links ---------- */}
        //         <div className="hidden md:flex items-center gap-8">
        //             {NAV_ITEMS.map(([path, Icon, label]) => (
        //                 <NavLink
        //                     key={path}
        //                     to={path}
        //                     className={({ isActive }) =>
        //                         [
        //                             'text-sm transition-colors relative py-1',
        //                             isActive
        //                                 ? 'text-(--ink) font-medium border-b-2 border-(--ink)'
        //                                 : 'text-(--dark-pink) hover:text-(--hover-pink)',
        //                         ].join(' ')
        //                     }
        //                 >
        //                     <Icon className="w-4 h-4 mr-1 inline-block" />
        //                     {label}
        //                 </NavLink>
        //             ))}
        //         </div>

        //         {/* ---------- Right: Actions ---------- */}
        //         <div className="flex items-center gap-3">
        //             <button
        //                 onClick={handleSwitchToTraveling}
        //                 className="hidden shadow-sm md:block text-sm font-medium text-(--ink) hover:bg-(--subtle-bg) px-4 py-2 rounded-full transition-colors"
        //             >

        //                 Switch to traveling
        //             </button>

        //             {/* Avatar */}
        //             <button
        //                 onClick={handleSwitchToTraveling}
        //                 className="text-white bg-(--dark-pink) w-9 h-9 rounded-full  text-sm font-semibold flex items-center justify-center transition-colors"
        //                 aria-label="Account"
        //             >
        //                 {userName.charAt(0).toUpperCase()}
        //             </button>

        //             {/* Hamburger */}
        //             <button
        //                 className=" w-9 h-9 rounded-full bg-(--subtle-bg) hover:bg-(--line) flex items-center justify-center transition-colors"
        //                 aria-label="Open menu"
        //             >
        //                 <Menu />
        //             </button>
        //         </div>
        //     </div>
        // </nav>

        <NavBar navItems={NAV_ITEMS} userName={userName} onSwitchToTraveling={handleSwitchToTraveling} />
    );
};

export default HostNavbar;