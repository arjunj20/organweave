import { useSelector } from "react-redux";
import useLogout from "../actions/UseLogout";

const Dashboard = () => {

    const auth = useSelector((state) => state.auth);

    console.log(auth.user);
    console.log(auth.isAuthenticated);

    const handleLogout = useLogout()

    return (
        <div>
            <h1>Welcome {auth.user.first_name}</h1>
             <button onClick={handleLogout}>
                Logout
            </button>
        </div>
    );
};

export default Dashboard;