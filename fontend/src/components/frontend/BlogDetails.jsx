import React, { useEffect, useState } from 'react'
import Footer from '../common/Footer'
import Header from '../common/Header'
import Hero from '../common/Hero'
import { Link, useParams } from 'react-router-dom'
import { apiUrl, fileUrl } from '../common/http'

const BlogDetails = () => {
    const params = useParams();
    const [blog, setBlog] = useState([]);
    const [latestblog, setLatest] = useState([]);
    const fetchlatestBlog = async () => {
        const res = await fetch(`${apiUrl}/letest_article`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        const result = await res.json();
        setLatest(result.data);
    };
    const fetchBlog = async () => {
        const res = await fetch(`${apiUrl}/get_singlearticle/${params.id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        const result = await res.json();
        setBlog(result.data);
    };
    useEffect(() => {
        fetchBlog();
        fetchlatestBlog();
    }, [params.id]);
    return (
        <>
            <Header />
            {/* Hero Section */}
            <Hero
                perHeading='Quality. Integrity. Value.'
                heading={`${blog.title}`}
                text=''
            />
            <div className="container mt-5 mb-5">
                <div className="row">
                    <div className="col-md-8">
                        <h2>{blog.title}</h2>
                        <div className="pb-3">by <strong>{blog.author}</strong> on {blog.created_at}</div>
                        <div className="pe-md-5 pb-3">
                            <img src={`${fileUrl}uploads/article/large/${blog.image}`} alt="" className='w-100' />
                        </div>
                        <div dangerouslySetInnerHTML={{ __html: blog.content }}>

                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card shadow border-0">
                            <div className="card-body p-4">
                                <h3 className="mt-2 mb-3">Latest Blogs</h3>
                                {
                                    latestblog && latestblog.map((blog, index) => {
                                        return (
                                            <div className="d-flex" key={index}>
                                                <div className="pe-3 pb-2">
                                                    <img width={100} src={`${fileUrl}uploads/article/large/${blog.image}`} />
                                                </div>
                                                <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
                                                <hr />
                                            </div>
                                        )
                                    })
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default BlogDetails