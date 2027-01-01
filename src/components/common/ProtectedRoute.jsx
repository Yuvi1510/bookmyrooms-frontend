import {navigate} from 'react-router-dom';
import {setUser, clearUser} from '../../js/slices/authUserSlice';
import {useSelector} from 'react-redux';

const ProtectedRoute = ({children, allowedRoles}) => {
    const user = useSelector((state) => state.authUser.user);
    
    if(!user){
        return <navigate to="/login" replace />;
    }

    if(allowedRoles && !allowedRoles.some(role => user.roles.includes(role))){
        return <navigate to="/unauthorized" replace />;
    }

    return children;
}