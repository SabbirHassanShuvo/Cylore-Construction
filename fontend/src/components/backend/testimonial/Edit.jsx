import React, { useState } from 'react'
import Header from '../../common/Header'
import Sidebar from '../../common/Sidebar'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Footer from '../../common/Footer'
import { useForm } from 'react-hook-form'
import { apiUrl, fileUrl, token } from '../../common/http'
import { toast } from 'react-toastify'

const Edit = () => {
    const [testimonial, setTestimonial] = useState([]);
    const [isDisable, setIsDisable] = useState(false);
    const [imageId, setImageId] = useState(null);

    const params = useParams();
    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: async () => {
            const res = await fetch(apiUrl + '/showtestimoinal/' + params.id, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    Authorization: `Bearer ${token()}`,
                },
            });
            const result = await res.json();
            setTestimonial(result.data);
            return {
                testimonial: result.data.testimonial,
                citation: result.data.citation,
                status: result.data.status,
            }
        }
    });
    const navigate = useNavigate();
    const onSubmit = async (data) => {
        const newData = {
            ...data, 'imageId': imageId
        }
        const res = await fetch(apiUrl + '/updatetestimoinal/' + params.id, {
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
            navigate('/admin/testimonial')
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
                                        <h5 className="services">Testimonial</h5>
                                        <Link to="/admin/testimonial" className="btn btn-primary">Back</Link>
                                    </div>
                                    <hr />
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        <div className="mb-3">
                                            <label htmlFor="" className="form-label">Tesimonial</label>
                                            <textarea
                                                className={`form-control ${errors.testimonial ? 'is-invalid' : ''}`}
                                                {...register("testimonial", {
                                                    required: "The testimonial field is required",
                                                })}
                                                rows={4}></textarea>
                                            {errors.testimonial && (
                                                <div className="invalid-feedback">{errors.testimonial.message}</div>
                                            )}
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="" className="form-label">Citation</label>
                                            <input
                                                className={`form-control ${errors.citation ? 'is-invalid' : ''}`}
                                                {...register("citation", {
                                                    required: "The citation field is required",
                                                })}
                                                type="text"
                                            />
                                            {errors.citation && (
                                                <div className="invalid-feedback">{errors.citation.message}</div>
                                            )}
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
                                                testimonial.image &&
                                                <img src={`${fileUrl}uploads/testimonial/samll/${testimonial.image}`} alt="" className="img-fluid" />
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