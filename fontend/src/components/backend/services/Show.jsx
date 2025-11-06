import { useState, useEffect } from "react";
import Footer from "../../common/Footer";
import Header from "../../common/Header";
import Sidebar from "../../common/Sidebar";
import { apiUrl, token } from "../../common/http";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const Show = () => {
    const [service, setService] = useState([]);

    const fetchService = async () => {
        const res = await fetch(apiUrl + '/getservices', {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                Authorization: `Bearer ${token()}`,
            },
        });

        const result = await res.json();
        // console.log(result);
        setService(result.data);
    };

    // Delete Service
    const handleDelete = async (id) => {
        if (confirm("Are you sure to delete this service?")) {
            const res = await fetch(apiUrl + '/deleteservices/' + id, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    Authorization: `Bearer ${token()}`,
                },
            });
            const result = await res.json();
            if (result.status == true) {
                const newServices = service.filter((service) => service.id !== id);
                setService(newServices);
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
                                        <h5 className="services">Services</h5>
                                        <Link to="/admin/service/create" className="btn btn-primary">Create</Link>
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
                                            {service.map((service, index) => (
                                                <tr key={index}>
                                                    <td>{service.title}</td>
                                                    <td>{service.slug}</td>
                                                    <td>{
                                                        service.status === 1 ? 'Active' : 'Inactive'
                                                    }</td>
                                                    <td>
                                                        <Link to={`/admin/service/edit/${service.id}`} className="btn btn-warning btn-sm">Edit</Link>
                                                        <Link onClick={() => handleDelete(service.id)} className="btn btn-danger btn-sm ms-2">Delet</Link>
                                                    </td>
                                                </tr>
                                            ))}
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