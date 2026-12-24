import HostNavbar from '../components/host/HostNavbar'
import { Outlet, useLocation } from 'react-router'

const Host = () => {
    const { pathname } = useLocation();
    const isListingFlow = pathname.startsWith('/host/listings/new');

    return (
         <div className="min-h-screen  bg-white">
            <HostNavbar />
            <main className={isListingFlow ? "host-listing-main" : "px-4 pb-10 pt-20 sm:px-6 lg:pt-24"}>
                <Outlet />
            </main>
        </div>
    )
}

export default Host