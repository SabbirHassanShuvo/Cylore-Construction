import { useEffect, useState } from 'react'
import Header from '../../common/Header'
import Sidebar from '../../common/Sidebar'
import { Link } from 'react-router-dom'
import Footer from '../../common/Footer'
import { apiUrl, token } from '../../common/http'
import { toast } from 'react-toastify'
const Show = () => {
    const [project, setProject] = useState([]);

    const fetchService = async () => {
        const res = await fetch(apiUrl + '/getproject', {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                Authorization: `Bearer ${token()}`,
            },
        });
        const result = await res.json();
        setProject(result.data);
    };
    // Delete Project
    const handleDelete = async (id) => {
        if (confirm("Are you sure to delete this Project?")) {
            const res = await fetch(apiUrl + '/deleteproject/' + id, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    Authorization: `Bearer ${token()}`,
                },
            });
            const result = await res.json();
            if (result.status == true) {
                const newProject = project.filter((project) => project.id !== id);
                setProject(newProject);
                toast.success(result.message);
            } else {
                toast.error(result.message);
            }
        }
    }
    useEffect(() => {
        fetchService();
    }, []);
    return (
        <>
            <Header />
            <main className='dashboard my-5'>
                <div className="container">
                    <div className="row">
                        <div className="col-md-3">
                            <Sidebar />
                        </div>
                        <div className="col-md-9">
                            {/* Dashboard */}
                            <div className="card shadow border-0">
                                <div className="card-body p-4">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <h5 className="services">Projects</h5>
                                        <Link to="/admin/project/create" className="btn btn-primary">Create</Link>
                                    </div>
                                    <hr />
                                    <table className="table table-striped">
                                        <thead>
                                            <tr>
                                                <th>Name</th>
                                                <th>Slug</th>
                                                <th>Status</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {project && project.length > 0 ? (
                                                project.map((project, index) => (
                                                    <tr key={index}>
                                                        <td>{project.title}</td>
                                                        <td>{project.slug}</td>
                                                        <td>{project.status === 1 ? 'Active' : 'Inactive'}</td>
                                                        <td>
                                                            <Link to={`/admin/project/edit/${project.id}`} className="btn btn-warning btn-sm">Edit</Link>
                                                            <Link onClick={() => handleDelete(project.id)} className="btn btn-danger btn-sm ms-2">Delete</Link>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="4">No projects found</td>
                                                </tr>
                                            )}

                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div >
            </main >
            <Footer />
        </>
    )
}

export default Show