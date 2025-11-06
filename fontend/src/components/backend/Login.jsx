import Header from '../../components/common/Header'
import Footer from '../../components/common/Footer'
import { useForm } from "react-hook-form"
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/Auth';

const Login = () => {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        try {
            const res = await fetch("http://127.0.0.1:8000/api/authenticate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await res.json();

            // Ensure result.status is checked properly
            if (result.status === false || result.status === "false") {
                toast.error(result.message || "Eniter email/password is incorrect", { position: "top-center" });
            } else if (result.status === true || result.status === "true") {
                const userInfo = {
                    id: result.data.id || null,
                    token: result.token,
                }
                localStorage.setItem("userInfo", JSON.stringify(userInfo));
                toast.success("Login successful!");
                login(userInfo);
                navigate("/admin/dashboard");
            } else {
                toast.error("Something went wrong!", { position: "top-center" });
            }
        } catch (error) {
            console.error("Error during login:", error);
            toast.error("Something went wrong!", { position: "top-center" });
        }
    };

    return (
        <>
            <Header />
            <main>
                <div className="container my-5 d-flex justify-content-center align-items-center">
                    <div className="login-form">
                        <div className="card shadow border-0">
                            <div className="card-body">
                                <form onSubmit={handleSubmit(onSubmit)}>
                                    <h4 className='mb-3'>Login Here</h4>
                                    <div className="mb-3">
                                        <label htmlFor="email" className="form-label">Email</label>
                                        <input
                                            type="text"
                                            id="email"
                                            placeholder="Email"
                                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                            {...register('email', {
                                                required: 'Email is required',
                                                pattern: {
                                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                    message: 'Invalid email address',
                                                },
                                            })}
                                        />
                                        {errors.email && (
                                            <div className="invalid-feedback">{errors.email.message}</div>
                                        )}
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="password" className="form-label">Password</label>
                                        <input
                                            type="password"
                                            id="password"
                                            placeholder="Password"
                                            className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                                            {...register('password', {
                                                required: 'Password is required',
                                                minLength: {
                                                    value: 8,
                                                    message: 'Password must be at least 6 characters',
                                                },
                                            })}
                                        />
                                        {errors.password && (
                                            <div className="invalid-feedback">{errors.password.message}</div>
                                        )}
                                    </div>
                                    <button type='submit' className='btn btn-primary'>Login</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    )
}

export default Login