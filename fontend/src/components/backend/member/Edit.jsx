import { useState } from 'react'
import Header from '../../common/Header'
import Sidebar from '../../common/Sidebar'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Footer from '../../common/Footer'
import { useForm } from 'react-hook-form'
import { apiUrl, fileUrl, token } from '../../common/http'
import { toast } from 'react-toastify'
const Edit = () => {
    const [member, setMember] = useState([]);
    const [isDisable, setIsDisable] = useState(false);
    const [imageId, setImageId] = useState(null);

    const params = useParams();
    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: async () => {
            const res = await fetch(apiUrl + '/showmember/' + params.id, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    Authorization: `Bearer ${token()}`,
                },
            });
            const result = await res.json();
            setMember(result.data);
            return {
                name: result.data.name,
                job_title: result.data.job_title,
                linkedin_url: result.data.linkedin_url,
                status: result.data.status,
            }
        }
    });
    const navigate = useNavigate();
    const onSubmit = async (data) => {
        const newData = {
            ...data, 'imageId': imageId
        }
        const res = await fetch(apiUrl + '/updatemember/' + params.id, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                Authorization: `Bearer ${token()}`,
            },
            body: JSON.stringify(newData),
        });

        const result = await res.json();
        if (result.status == true) {
            toast.success(result.message)
            navigate('/admin/member')
        } else {
            toast.error(result.message)
        }
    }
    const handleFile = async (e) => {
        const formData = new FormData();
        const file = e.target.files[0];
        formData.append('image', file);
        setIsDisable(true);

        await fetch(apiUrl + '/tempimage', {
            method: "POST",
            headers: {
                Accept: "application/json",
                Authorization: `Bearer ${token()}`,
            },
            body: formData
        }).then(response => response.json())
            .then(result => {
                setIsDisable(false);
                if (result.status == false) {
                    toast.error(result.errors.image[0])
                } else {
                    setImageId(result.data.id)
                }
            })
    }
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
                                        <h5 className="services">Member / Create</h5>
                                        <Link to="/admin/article" className="btn btn-primary">Back</Link>
                                    </div>
                                    <hr />
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        <div className="mb-3">
                                            <label htmlFor="" className="form-label">Name</label>
                                            <input
                                                className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                                                {...register("name", {
                                                    required: "The name field is required",
                                                })}
                                                type="text"
                                                id="name"
                                            />
                                            {errors.name && (
                                                <div className="invalid-feedback">{errors.name.message}</div>
                                            )}
                                        </div>

                                        <div className="mb-3">
                                            <label htmlFor="slug" className="form-label">Job title</label>
                                            <input
                                                className={`form-control ${errors.job_title ? 'is-invalid' : ''}`}
                                                {...register("job_title", {
                                                    required: "The job title field is required",
                                                })}
                                                type="text" id="job_title" />
                                            {errors.job_title && (
                                                <div className="invalid-feedback">{errors.job_title.message}</div>
                                            )}
                                        </div>

                                        <div className="mb-3">
                                            <label htmlFor="linkedin_url" className="form-label">Linkdin Url</label>
                                            <input
                                                className={`form-control`}
                                                {...register("linkedin_url")}
                                                type="text" id="linkedin_url" />
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="" className="form-label">Status</label>
                                            <select className="form-control"
                                                {
                                                ...register("status")
                                                }>
                                                <option value="1">Active</option>
                                                <option value="0">Block</option>
                                            </select>
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="" className="form-label">Image</label>
                                            <input onChange={handleFile} type="file" className="form-control" />
                                        </div>
                                        <div className="pb-3">
                                            {
                                                member.image &&
                                                <img src={`${fileUrl}uploads/member/samll/${member.image}`} alt="" className="img-fluid" />
                                            }
                                        </div>
                                        <button disabled={isDisable} type="submit" className="btn btn-primary">Submit</button>
                                    </form>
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

export default Edit