import { useAuth } from "../context/AuthContext";

function Dashboard(){
    const { user } = useAuth();
    
    return (
        <div>
            <h1> Welcome to CookBook</h1>
            <h2> Hello, {user?.name}</h2>
            <p> This is your dashboard</p>
        </div>
    );
}
export default Dashboard;