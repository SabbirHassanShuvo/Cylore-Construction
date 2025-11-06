import React, { useEffect, useState } from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import Hero from '../common/Hero'
import { apiUrl, fileUrl } from '../common/http'
import { Link, useParams } from 'react-router-dom'

const ProjectDetails = () => {
    const params = useParams();
    const [project, setProject] = useState([]);
    const fetchService = async () => {
        const res = await fetch(`${apiUrl}/get_singleproject/${params.id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        const result = await res.json();
        setProject(result.data);
    };
    useEffect(() => {
        fetchService();
    }, []);
    return (
        <>
            <Header />
            {/* Hero Section */}
            <Hero
                perHeading='Quality. Integrity. Value.'
                heading={`${project.title}`}
                text=''
            />
            <section className="section-10">
                <div className="container py-5">
                    <div className="row">
                        <div className="col-md-4">
                            <div className="card shadow border-e sidebar">
                                <div className="card-body px-4 py-4">
                                    <h3 className="mt-2 mb-3">Insights</h3>
                                    <ul>
                                        {
                                            project.location &&
                                            <li className="mb-2">
                                                <span className="text-body-secondary">Location</span>
                                                <p> {project.location}</p>
                                            </li>
                                        }
                                        {
                                            project.construction_type &&
                                            <li className="mb-2">
                                                <span className="text-body-secondary">Construction type</span>
                                                <p> {project.construction_type}</p>
                                            </li>
                                        }
                                        {
                                            project.sector &&
                                            <li className="mb-2">
                                                <span className="text-body-secondary">Sector</span>
                                                <p> {project.sector}</p>
                                            </li>
                                        }

                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-8">
                            <div>
                                <img src={`${fileUrl}uploads/project/large/${project.image}`} alt="" className='w-100' />
                            </div>
                            <h3 className='py-3'>{project.title}</h3>
                            <div dangerouslySetInnerHTML={{ __html: project.content }}></div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default ProjectDetails