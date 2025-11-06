import { Link, useNavigate, useParams } from "react-router-dom"
import Header from "../../common/Header"
import Sidebar from "../../common/Sidebar"
import Footer from "../../common/Footer"
import { useForm } from "react-hook-form"
import { apiUrl, token, fileUrl } from "../../common/http"
import { toast } from "react-toastify"
import React, { useState, useRef, useMemo } from 'react';
import JoditEditor from 'jodit-react';
const Edit = ({ placeholder }) => {
    const editor = useRef(null);
    const [content, setContent] = useState('');
    const [service, setService] = useState('');
    const [isDisable, setIsDisable] = useState(false);
    const [imageId, setImageId] = useState(null);
    const params = useParams();

    const config = useMemo(() => ({
        readonly: false, // all options from https://xdsoft.net/jodit/docs/,
        placeholder: placeholder || ''
    }),
        [placeholder]
    );
    const { register, handleSubmit, watch, formState: { errors } } = useForm({
        defaultValues: async () => {
            const res = await fetch(apiUrl + '/showservices/' + params.id, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    Authorization: `Bearer ${token()}`,
                },
            });
            const result = await res.json();
            setContent(result.data.content);
            setService(result.data);
            return {
                title: result.data.title,
                slug: result.data.slug,
                short_desc: result.data.short_desc,
                status: result.data.status,
            }
        }
    });
    const navigate = useNavigate();

    const onSubmit = async (data) => {
        const newData = {
            ...data, 'content': content, 'imageId': imageId
        }
        const res = await fetch(apiUrl + '/updateservices/' + params.id, {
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
            navigate('/admin/service')
        } else {
            toast.error(result.message)
        }
    }
    const handleFile = async (e) => {
        const formData = new FormData();
        const file = e.target.files[0];
        formData.append('image', file);

        await fetch(apiUrl + '/tempimage', {
            method: "POST",
            headers: {
                Accept: "application/json",
                Authorization: `Bearer ${token()}`,
            },
            body: formData
        }).then(response => response.json())
            .then(result => {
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
                                        <h5 className="services">Services</h5>
                                        <Link to="/admin/service" className="btn btn-primary">Back</Link>
                                    </div>
                                    <hr />
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        <div className="mb-3">
                                            <label htmlFor="" className="form-label">Title</label>
                                            <input
                                                className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                                                {...register("title", {
                                                    required: "The title field is required",
                                                })}
                                                type="text"
                                                id="title"
                                            />
                                            {errors.title && (
                                                <div className="invalid-feedback">{errors.title.message}</div>
                                            )}
                                        </div>

                                        <div className="mb-3">
                                            <label htmlFor="slug" className="form-label">Slug</label>
                                            <input
                                                className={`form-control ${errors.slug ? 'is-invalid' : ''}`}
                                                {...register("slug", {
                                                    required: "The slug field is required",
                                                })}
                                                type="text" id="slug" />
                                            {errors.slug && (
                                                <div className="invalid-feedback">{errors.slug.message}</div>
                                            )}
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="" className="form-label">Short Descrition</label>
                                            <textarea
                                                className={`form-control ${errors.short_desc ? 'is-invalid' : ''}`}
                                                {...register("short_desc")}
                                                rows={4}></textarea>
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="" className="form-label">Content</label>
                                            <JoditEditor
                                                ref={editor}
                                                value={content}
                                                config={config}
                                                tabIndex={1}
                                                onBlur={newContent => setContent(newContent)}
                                                onChange={newContent => { }}
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="" className="form-label">Image</label>
                                            <input onChange={handleFile} type="file" className="form-control" />
                                        </div>
                                        <div className="pb-3">
                                            {
                                                service.image && <img src={fileUrl + 'uploads/service/samll/' + service.image} />

                                            }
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
                                        <button disabled={isDisable} type="submit" className="btn btn-primary">Update</button>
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