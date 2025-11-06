import { Link } from "react-router-dom";
import Footer from "../../components/common/Footer"
import Header from "../../components/common/Header"
import Hero from "../../components/common/Hero"
import { apiUrl, fileUrl, token } from '../common/http';
import { useEffect, useState } from 'react';
const Service = () => {
    const [services, setService] = useState([]);
    const fetchService = async () => {
        const res = await fetch(apiUrl + '/getservices', {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                Authorization: `Bearer ${token()}`,
            },
        });

        const result = await res.json();
        // console.log(result);
        setService(result.data);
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
                heading='Our Services'
                text='We excel at transforming visions into reality through outstanding.'
            />
            {/* Our Services */}
            <section className='section-3 py-5'>
                <div className='container py-5'>
                    <div className='section-header text-center'>
                        <span>our service</span>
                        <h2>Our Construction service</h2>
                        <p>We offer a diverse array of construction services, spanning residential, commercial, and industrial projects.</ p>
                    </div>
                    <div className="row pt-4">
                        {services && services.map(services => {
                            return (
                                <div className="col-md-3 col-lg-3 pt-4" key={services.id}>
                                    <div className="item">
                                        <div className="service-image">
                                            <img src={`${fileUrl}uploads/service/samll/${services.image}`} alt="" className="w-100" />
                                        </div>
                                        <div className="service-body">
                                            <div className="service-title">
                                                <h3>{services.title}</h3>
                                            </div>
                                            <div className="service-content">
                                                <p>{services.short_desc}</p>
                                            </div>
                                            <Link to={`/service/${services.id}`} className="btn btn-primary">Read More</Link>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
            <Footer />
        </>
    )
}

export default Service