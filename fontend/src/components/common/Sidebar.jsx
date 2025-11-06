import { useContext } from "react"
import { AuthContext } from "../backend/context/Auth"
import { Link } from "react-router-dom"

const Sidebar = () => {
    const { logout } = useContext(AuthContext)
    return (
        <>
            <div className="card shadow border-0 mb-2">
                <div className="card-body p-4 sidebar">
                    <h4>Cylore Construction</h4>
                    <ul>
                        <li><Link to="/admin/dashboard">Dashboard</Link></li>
                        <li><Link to="/admin/service">Service</Link></li>
                        <li><Link to="/admin/project">Projects</Link></li>
                        <li><Link to="/admin/article">Articles</Link></li>
                        <li><Link to="/admin/testimonial">TestiMonial</Link></li>
                        <li><Link to="/admin/member">Team Member</Link></li>
                        <li>
                            <button onClick={logout} className="btn btn-primary mt-4">Logout</button>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default Sidebar