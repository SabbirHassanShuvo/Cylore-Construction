import React, { useMemo, useRef, useState } from 'react'
import Header from '../../common/Header'
import Sidebar from '../../common/Sidebar'
import { Link, useNavigate, useParams } from 'react-router-dom'
import JoditEditor from 'jodit-react'
import Footer from '../../common/Footer'
import { useForm } from 'react-hook-form'
import { apiUrl, fileUrl, token } from '../../common/http'
import { toast } from 'react-toastify'


const Edit = ({ placeholder }) => {
    const editor = useRef(null);
    const [content, setContent] = useState('');
    const [article, setArticle] = useState([]);
    const [isDisable, setIsDisable] = useState(false);
    const [imageId, setImageId] = useState(null);

    const config = useMemo(() => ({
        readonly: false,
        placeholder: placeholder || ''
    }),
        [placeholder]
    );
    const params = useParams();
    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: async () => {
            const res = await fetch(apiUrl + '/showarticle/' + params.id, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    Authorization: `Bearer ${token()}`,
                },
            });
            const result = await res.json();
            setContent(result.data.content);
            setArticle(result.data);
            return {
                title: result.data.title,
                slug: result.data.slug,
                author: result.data.author,
                status: result.data.status,
            }
        }
    });
    const navigate = useNavigate();
    const onSubmit = async (data) => {
        const newData = {
            ...data, 'content': content, 'imageId': imageId
        }
        const res = await fetch(apiUrl + '/updatearticle/' + params.id, {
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
            navigate('/admin/article')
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
                                        <h5 className="services">Article</h5>
                                        <Link to="/admin/article" className="btn btn-primary">Back</Link>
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
                                            <label htmlFor="" className="form-label">Author</label>
                                            <input
                                                className={`form-control`}
                                                {...register("author")}
                                                type="text" />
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
                                            <label htmlFor="" className="form-label">Content</label>
                                            <JoditEditor
                                                ref={editor}
                                                value={content}
                                                config={config}
                                                tabIndex={1}
                                                onBlur={newContent => setContent(newContent)}
                                                onChange={newContent => { newContent }}
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="" className="form-label">Image</label>
                                            <input onChange={handleFile} type="file" className="form-control" />
                                        </div>
                                        <div className="pb-3">
                                            {
                                                article.image &&
                                                <img src={`${fileUrl}uploads/article/samll/${article.image}`} alt="" className="img-fluid" />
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