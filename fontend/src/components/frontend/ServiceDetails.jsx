import React, { useEffect, useState } from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import Hero from '../common/Hero'
import { apiUrl, fileUrl } from '../common/http'
import { Link, useParams } from 'react-router-dom'

const ServiceDetails = () => {
    const params = useParams();
    const [service, setService] = useState([]);
    const [services, setServices] = useState([]);
    const fetchServices = async () => {
        const res = await fetch(`${apiUrl}/get_services`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        const result = await res.json();
        setServices(result.data);
    };
    const fetchService = async () => {
        const res = await fetch(`${apiUrl}/get_singleservices/${params.id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        const result = await res.json();
        setService(result.data);
    };
    useEffect(() => {
        fetchService();
        fetchServices();
    }, [params.id]);
    return (
        <>
            <Header />
            {/* Hero Section */}
            <Hero
                perHeading='Quality. Integrity. Value.'
                heading={`${service.title}`}
                text=''
            />
            <section className="section-10">
                <div className="container py-5">
                    <div className="row">
                        <div className="col-md-3">
                            <div className="card shadow border-e sidebar">
                                <div className="card-body px-4 py-4">
                                    <h3 className="mt-2 mb-3">Our Services</h3>
                                    <ul>
                                        {
                                            services && services.map((services) => {
                                                return (
                                                    <li key={services.id}>
                                                        <Link to={`/service/${services.id}`}>
                                                            {services.title}
                                                        </Link>
                                                    </li>
                                                )
                                            })
                                        }
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-9">
                            <div>
                                <img src={`${fileUrl}uploads/service/large/${service.image}`} alt="" className='w-100' />
                            </div>
                            <h3 className='py-3'>{service.title}</h3>
                            <div dangerouslySetInnerHTML={{ __html: service.content }}></div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default ServiceDetails