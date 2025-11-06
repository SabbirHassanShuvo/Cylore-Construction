import { useState, useEffect } from "react";
import Footer from "../../common/Footer";
import Header from "../../common/Header";
import Sidebar from "../../common/Sidebar";
import { apiUrl, token } from "../../common/http";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const Show = () => {
    const [article, setArticle] = useState([]);

    const fetchService = async () => {
        const res = await fetch(apiUrl + '/getarticle', {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                Authorization: `Bearer ${token()}`,
            },
        });

        const result = await res.json();
        // console.log(result);
        setArticle(result.data);
    };
    const handleDelete = async (id) => {
        if (confirm("Are you sure to delete this Project?")) {
            const res = await fetch(apiUrl + '/deletearticle/' + id, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    Authorization: `Bearer ${token()}`,
                },
            });
            const result = await res.json();
            if (result.status == true) {
                const newArticle = article.filter((project) => project.id !== id);
                setArticle(newArticle);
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
                                        <h5 className="services">Article</h5>
                                        <Link to="/admin/article/create" className="btn btn-primary">Create</Link>
                                    </div>
                                    <hr />
                                    <table className="table table-striped">
                                        <thead>
                                            <tr>
                                                <th>Title</th>
                                                <th>Slug</th>
                                                <th>Status</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {article.map((article, index) => (
                                                <tr key={index}>
                                                    <td>{article.title}</td>
                                                    <td>{article.slug}</td>
                                                    <td>{
                                                        article.status === 1 ? 'Active' : 'Inactive'
                                                    }</td>
                                                    <td>
                                                        <Link to={`/admin/article/edit/${article.id}`} className="btn btn-warning btn-sm">Edit</Link>
                                                        <Link onClick={() => handleDelete(article.id)} className="btn btn-danger btn-sm ms-2">Delet</Link>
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