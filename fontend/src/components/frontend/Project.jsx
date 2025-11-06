import Footer from "../../components/common/Footer"
import Header from "../../components/common/Header"
import Hero from "../../components/common/Hero"
import { useEffect, useState } from "react";
import { apiUrl, fileUrl } from "../common/http";
import { Link } from "react-router-dom";
const Project = () => {
    const [project, setProjects] = useState([]);
    const fetchProjects = async () => {
        const response = await fetch(apiUrl + '/get_projects', {
            method: 'GET',
        });
        const result = await response.json();
        if (result.status == true) {
            setProjects(result.data);
        }
    }
    useEffect(() => {
        fetchProjects();
    }, []);
    return (
        <>
            <main>
                <Header />
                {/* Hero Section */}
                <Hero
                    perHeading='Quality. Integrity. Value.'
                    heading='Our Projects'
                    text='We excel at transforming visions into reality through outstanding.'
                />
                {/* Our Project */}
                <section className='section-3 py-5'>
                    <div className='container py-5'>
                        <div className='section-header text-center'>
                            <span>our projects</span>
                            <h2>Discover our diverse range of projects </h2>
                            <p>We offer a diverse array of construction services, spanning residential, commercial, and industrial projects.</ p>
                        </div>
                        <div className="project-wapper p-5">
                            <div className="row pt-4">
                                {project && project.map((project, index) => {
                                    return (
                                        <div className="col-md-3 col-lg-3 pt-4" key={index}>
                                            <div className="item">
                                                <div className="service-image">
                                                    <img src={`${fileUrl}uploads/project/samll/${project.image}`} alt="" className='w-100' />
                                                </div>
                                                <div className="service-body">
                                                    <div className="service-title">
                                                        <h3>{project.title}</h3>
                                                    </div>
                                                    <div className="service-content">
                                                        <p>{project.short_desc}</p>
                                                    </div>
                                                    <Link to={`/project/${project.id}`} className="btn btn-primary">Read More</Link>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                </section>
                <Footer />
            </main>
        </>
    )
}

export default Project