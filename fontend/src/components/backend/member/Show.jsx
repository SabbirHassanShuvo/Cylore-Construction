import { useState, useEffect } from "react";
import Footer from "../../common/Footer";
import Header from "../../common/Header";
import Sidebar from "../../common/Sidebar";
import { apiUrl, token } from "../../common/http";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
const Show = () => {
    const [member, setMember] = useState([]);

    const fetchMember = async () => {
        const res = await fetch(apiUrl + '/getmember', {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                Authorization: `Bearer ${token()}`,
            },
        });

        const result = await res.json();
        // console.log(result);
        setMember(result.data);
    };
    const handleDelete = async (id) => {
        if (confirm("Are you sure to delete this Project?")) {
            const res = await fetch(apiUrl + '/deletemember/' + id, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    Authorization: `Bearer ${token()}`,
                },
            });
            const result = await res.json();
            if (result.status == true) {
                const newArticle = member.filter((member) => member.id !== id);
                setMember(newArticle);
                toast.success(result.message);
            } else {
                toast.error(result.message);
            }
        }
    }
    useEffect(() => {
        fetchMember();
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
                                        <h5 className="services">Article</h5>
                                        <Link to="/admin/member/create" className="btn btn-primary">Create</Link>
                                    </div>
                                    <hr />
                                    <table className="table table-striped">
                                        <thead>
                                            <tr>
                                                <th>Title</th>
                                                <th>Job title</th>
                                                <th>Status</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {member.map((member, index) => (
                                                <tr key={index}>
                                                    <td>{member.name}</td>
                                                    <td>{member.job_title}</td>
                                                    <td>{
                                                        member.status === 1 ? 'Active' : 'Inactive'
                                                    }</td>
                                                    <td>
                                                        <Link to={`/admin/member/edit/${member.id}`} className="btn btn-warning btn-sm">Edit</Link>
                                                        <Link onClick={() => handleDelete(member.id)} className="btn btn-danger btn-sm ms-2">Delet</Link>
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