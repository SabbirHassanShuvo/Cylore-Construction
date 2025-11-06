import Icon1 from '../../assets/images/icon-1.svg';
import 'swiper/css/pagination';
import About from '../../components/common/About';
import Header from '../../components/common/Header'
import Footer from '../../components/common/Footer'
import LatestService from '../common/LatestService';
import LatestProject from '../common/LatestProject';
import LatestArticle from '../common/LatestArticle';
import LatestTestimonial from '../common/LatestTestimonial';
const Home = () => {
    return (
        <>
            <Header />
            <main>
                {/* Hero Section */}
                <section className='section-1'>
                    <div className='hero d-flex align-items-center justify-content-center'>
                        <div className="container-fluid">
                            <div className="text-center">
                                <span>Welcome Amazing Construction</span>
                                <h1>Crafting dreams with <br /> precision and excellence.</h1>
                                <p>Wo axent at transforming visions into reality through outstanding pattomanship and pretice</p>
                                <div className='mt-4'>
                                    <a href="#" className='btn btn-primary'> Contact Now</a>
                                    <a href="#" className='btn btn-secondary ms-2'>View Project</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* About Section */}
                <About />

                {/* Our Service */}
                <LatestService />

                {/* Why Choose us */}
                <section className="section-4 py-5">
                    <div className="container py">
                        <div className="section-header text-center">
                            <span>Why Choose Us</span>
                            <h2>Discover our wide variety of projects.</h2>
                            <p>
                                Created in close partnership with our clients and collaborators, this approach merges industry expertise, decades of experience, innovation, and flexibility to consistently deliver excellence.
                            </p>
                        </div>
                        <div className="row pt-5">
                            <div className="col-md-4 mt-3 ">
                                <div className="card shadow border-0 p-4">
                                    <div className="card-icon">
                                        <img src={Icon1} alt="Icon" />
                                    </div>
                                    <div className="card-title mt-3">
                                        <h3>Cutting Edge Solutions</h3>
                                    </div>
                                    <p>
                                        Small actions create big impacts. It all begins and ends with each employee committing to safer work practices daily, ensuring they return home safely.
                                    </p>
                                </div>
                            </div>
                            <div className="col-md-4 mt-3 ">
                                <div className="card shadow border-0 p-4">
                                    <div className="card-icon">
                                        <img src={Icon1} alt="Icon" />
                                    </div>
                                    <div className="card-title mt-3">
                                        <h3>Cutting Edge Solutions</h3>
                                    </div>
                                    <p>
                                        Small actions create big impacts. It all begins and ends with each employee committing to safer work practices daily, ensuring they return home safely.
                                    </p>
                                </div>
                            </div>
                            <div className="col-md-4 mt-3 ">
                                <div className="card shadow border-0 p-4">
                                    <div className="card-icon">
                                        <img src={Icon1} alt="Icon" />
                                    </div>
                                    <div className="card-title mt-3">
                                        <h3>Cutting Edge Solutions</h3>
                                    </div>
                                    <p>
                                        Small actions create big impacts. It all begins and ends with each employee committing to safer work practices daily, ensuring they return home safely.
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </section>

                {/* Our Project */}
                <LatestProject />

                {/* Testimonial Section */}
                <LatestTestimonial />

                {/* Blog And News Section */}
                <LatestArticle />

            </main>
            <Footer />
        </>
    );

};

export default Home;