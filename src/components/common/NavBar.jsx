import { NavLink, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import Login from './login';
import Register from './register';
import axiosClient from '../../js/services/axiosClient';
import { useEffect } from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {setUser} from '../../js/slices/authUserSlice';

const NavBar = ({navItems,  userName }) => {
    const [inHostMode, setInHostMode] = useState(false);
    const [authModal, setAuthModal] = useState(null);
    const dispatch = useDispatch();
    const user = useSelector((state) => state.authUser.user);
    const navigate = useNavigate();

    const getCurrentUser = async () => {
        try{
            const response = await axiosClient.get('/users/me');
            dispatch(setUser(response.data));
            console.log('Current user:', user);
        }catch(error){
            console.error('Error fetching current user:', error);
        }
    }
    
    useEffect(() => {
        getCurrentUser();
    }, [user?.id]);


    const switchMode = () => {
        if (!inHostMode) {
            navigate('/host');
            setInHostMode(true);
        }
        else {
            navigate('/');
            setInHostMode(false);
        }
    };

    return (
        <>
            <nav className="w-full fixed top-0 z-40 bg-(--light-yellow) border-b border-(--line)">
                <div className="flex items-center justify-between px-6 h-16">
                    <p
                        onClick={() => navigate('/host/listings')}
                        className="flex items-center shrink-0 cursor-pointer gap-2"
                        aria-label="Host home"
                    >
                        <span className="text-(--dark-pink) text-2xl font-bold tracking-tight">
                            BookMyRooms
                        </span>
                    </p>

                    <div className="hidden md:flex items-center gap-8">
                        {navItems.map(([path, Icon, label]) => (
                            <NavLink
                                key={path}
                                to={path}
                                className={({ isActive }) =>
                                    [
                                        'text-sm transition-colors relative py-1',
                                        isActive
                                            ? 'text-(--ink) font-medium border-b-2 border-(--ink)'
                                            : 'text-(--dark-pink) hover:text-(--hover-pink)',
                                    ].join(' ')
                                }
                            >
                                <Icon className="w-4 h-4 mr-1 inline-block" />
                                {label}
                            </NavLink>
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={switchMode}
                            className="hidden  shadow-sm md:block text-sm font-medium text-(--ink) hover:bg-(--subtle-bg) px-4 py-2 rounded-full transition-colors"
                        >

                           { inHostMode? "Switch to traveling":"Switch to host"}
                        </button>

                        {userName?
                        (<>
                        <button
                            onClick={switchMode}
                            className="text-white bg-(--dark-pink) w-9 h-9 rounded-full  text-sm font-semibold flex items-center justify-center transition-colors"
                            aria-label="Account"
                        >
                            {userName?.charAt(0).toUpperCase()}
                        </button>

                        <button
                            className=" w-9 h-9 rounded-full bg-(--subtle-bg) hover:bg-(--line) flex items-center justify-center transition-colors"
                            aria-label="Open menu"
                        >
                            <Menu />
                        </button>
                        </>):<>
                        <button
                            type="button"
                            onClick={() => setAuthModal('login')}
                            className="text-(--dark-pink) px-4 py-2 font-semibold"
                        >
                            Log in
                        </button>
                        <button
                            type="button"
                            onClick={() => setAuthModal('register')}
                            className="bg-(--dark-pink) text-white px-4 py-2 rounded-full font-semibold"
                        >
                           Register
                        </button>
                        </>}
                    </div>
                </div>
            </nav>

            {authModal === 'login' && (
                <Login
                    open
                    onOpenChange={(open) => {
                        if (!open) setAuthModal(null);
                    }}
                    onSwitchToRegister={() => setAuthModal('register')}
                />
            )}
            {authModal === 'register' && (
                <Register
                    open
                    onOpenChange={(open) => {
                        if (!open) setAuthModal(null);
                    }}
                    onSwitchToLogin={() => setAuthModal('login')}
                />
            )}
        </>
    );
};

export default NavBar;
