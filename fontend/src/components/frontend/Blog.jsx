import Footer from "../../components/common/Footer"
import Header from "../../components/common/Header"
import Hero from "../../components/common/Hero"
import BlogImg from '../../assets/images/construction3.jpg';
import { useEffect, useState } from "react";
import { apiUrl, fileUrl } from "../common/http";
import { Link } from "react-router-dom";
const Blog = () => {
    const [article, setArticle] = useState([]);
    const fetchArticle = async () => {
        const response = await fetch(apiUrl + '/get_article', {
            method: 'GET',
        });
        const result = await response.json();
        if (result.status == true) {
            setArticle(result.data);
        }
    }
    useEffect(() => {
        fetchArticle();
    }, []);
    return (
        <>
            <Header />
            <Hero
                perHeading='Quality. Integrity. Value.'
                heading='Our Blogs'
                text='We excel at transforming visions into reality through outstanding.'
            />
            {/* Blog And News Section */}
            <section className="section-6 bg-light py-5">
                <div className="container">
                    <div className="section-header text-center">
                        <span>Blog & News</span>
                        <h2>Articles & Blog Posts</h2>
                        <p>
                            We offer a diverse array of construction services, spanning residential, commercial, and industrial projects.
                        </p>
                    </div>
                    <div className="blog-wapper p-5">
                        <div className="row">
                            {/* Blog Post 1 */}
                            {
                                article && article.map((article, index) => {
                                    return (
                                        <div className="col-md-4 mt-3" key={index}>
                                            <div className="card shadow border">
                                                <div className="card-img-top">
                                                    <img
                                                        className="w-100 h-100"
                                                        src={`${fileUrl}uploads/article/samll/${article.image}`}
                                                        alt="Blog Post"
                                                    />
                                                </div>
                                                <div className="card-body p-4">
                                                    <div>
                                                        <a href="#" className=''>{article.title}</a>
                                                    </div>
                                                    <div className="blog-button">
                                                        <Link to={`/blog/${article.id}`} className="btn btn-primary">
                                                            Read More
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    )
}

export default Blog