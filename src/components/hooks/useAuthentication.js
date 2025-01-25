import jwt from 'jwt-decode';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from "../api";
import { updateUserInfo } from '../redux/actions';
import { NotificationController } from '../utils/notificationController';

export default function useAuthentication() {

    const auth = useSelector(state => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token != null) {
            processToken(token);
            // navigate(window.location.pathname)
        } else {
            navigate("/login")
        }
    }, [])

    const processToken = (token) => {
        localStorage.setItem("token", token);
        const user = jwt(token);
        dispatch(updateUserInfo(token, user));
        return user;
    }

    const userLogout = async () => {
        localStorage.removeItem("token")
        localStorage.removeItem("tokencameratracker")
        dispatch(updateUserInfo(null, null));
        navigate("/login")
    }

    const userLogin = async (username, password) => {
        try {
            const { data } = await login(username, password);
            const user = processToken(data.token);
            return user;
        } catch (e) {
            NotificationController.showError(e.message);
            return null;
        }
    }

    return {
        user: auth?.user,
        userLogin,
        userLogout
    }

}