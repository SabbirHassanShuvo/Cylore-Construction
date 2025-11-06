import { useForm } from "react-hook-form";
import Footer from "../../components/common/Footer"
import Header from "../../components/common/Header"
import Hero from "../../components/common/Hero"
import { apiUrl } from "../common/http";
import { toast } from "react-toastify";

const Contact = () => {
    const { register, reset, handleSubmit, formState: { errors } } = useForm();
    const onSubmit = async (data) => {

        const res = await fetch(apiUrl + '/contact_go', {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        const result = await res.json();
        if (result.status == true) {
            toast.success(result.message)
            reset();
        } else {
            toast.error(result.message)
        }
    }
    return (
        <>
            <Header />
            <Hero
                perHeading='Quality. Integrity. Value.'
                heading='Our Contact'
                text='We excel at transforming visions into reality through outstanding.'
            />
            {/* Contact Section */}
            <section className="section-9 py-5">
                <div className="container">
                    <div className="section-header text-center">
                        <h2>Contact Us</h2>
                        <p>
                            We offer a diverse array of construction services, spanning residential, commercial, and industrial projects.
                        </p>
                    </div>
                    <div className="row mt-5">
                        <div className="col-md-3 mt-3">
                            <div className="card shadow border-0">
                                <div className="card-body p-4">
                                    <h3>Call Us</h3>
                                    <div>
                                        <a href="tel:8880000000">888-000-0000</a>
                                    </div>
                                    <div>
                                        <a href="tel:22212312345">222-123-12345</a>
                                    </div>

                                    <h3 className="mt-4">You Can Write Us</h3>
                                    <div>
                                        <a href="mailto:example@example.com">example@example.com</a>
                                    </div>
                                    <div>
                                        <a href="mailto:info@example.com">info@example.com</a>
                                    </div>

                                    <h3 className="mt-4">Address</h3>
                                    <div>
                                        B-18X, Rajaji Puram<br />
                                        Lucknow, Uttar Pradesh, 226017<br />
                                        Phone: 0922-400-XXXX
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-9 mt-3">
                            <div className="card shadow border-0">
                                <div className="card-body p-5">
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        <div className="row">
                                            {/* Name Input */}
                                            <div className="col-md-6 mb-2">
                                                <label htmlFor="name" className="form-label">Name</label>
                                                <input
                                                    type="text"
                                                    id="name"
                                                    className={`form-control form-control-lg ${errors.name ? 'is-invalid' : ''}`}
                                                    {
                                                    ...register("name", {
                                                        required: "Name is required",
                                                    })
                                                    }
                                                />
                                                {errors.name && (
                                                    <div className="invalid-feedback">{errors.name.message}</div>
                                                )}
                                            </div>

                                            {/* Email Input */}
                                            <div className="col-md-6 mb-2">
                                                <label htmlFor="email" className="form-label">Email</label>
                                                <input
                                                    type="email"
                                                    id="email"
                                                    className={`form-control form-control-lg ${errors.email ? 'is-invalid' : ''}`}
                                                    {
                                                    ...register("email", {
                                                        required: "Email is required",
                                                        pattern: {
                                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                            message: "Invalid email address",
                                                        }
                                                    })
                                                    }
                                                />
                                                {errors.email && (
                                                    <div className="invalid-feedback">{errors.email.message}</div>
                                                )}
                                            </div>
                                        </div>
                                        <div className="row">
                                            {/* Name Input */}
                                            <div className="col-md-6 mb-2">
                                                <label htmlFor="phone" className="form-label">Phone Number</label>
                                                <input
                                                    type="text"
                                                    id="name"
                                                    className="form-control form-control-lg"
                                                    {
                                                    ...register("phone")
                                                    }
                                                />
                                            </div>

                                            {/* Email Input */}
                                            <div className="col-md-6 mb-2">
                                                <label htmlFor="email" className="form-label">Subject</label>
                                                <input
                                                    type="subject"
                                                    id="subject"
                                                    className="form-control form-control-lg"
                                                    {
                                                    ...register("subject")
                                                    }
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label htmlFor="message" className="form-label">Message</label>
                                            <textarea
                                                {
                                                ...register("message")
                                                }
                                                id="message" className="form-control form-control-lg" rows="5"></textarea>
                                        </div>
                                        <button className="btn btn-primary btn-lg mt-3"> Submit</button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    )
}

export default Contact