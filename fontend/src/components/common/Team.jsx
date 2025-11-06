import { useEffect, useState } from "react";
import { apiUrl, fileUrl } from "../common/http";
const Team = () => {
    const [member, setMember] = useState([]);
    const fetchArticle = async () => {
        const response = await fetch(apiUrl + '/get_team', {
            method: 'GET',
        });
        const result = await response.json();
        if (result.status == true) {
            setMember(result.data);
        }
    }
    useEffect(() => {
        fetchArticle();
    }, []);
    return (
        <>
            <section className="section-8 bg-light py-5">
                <div className="container">
                    <div className="section-header text-center">
                        <span>Team</span>
                        <h2>Our Team</h2>
                        <p>
                            We offer a diverse array of construction services, spanning residential, commercial, and industrial projects.
                        </p>
                    </div>
                    <div className="row pt-5">
                        {
                            member && member.map((member, index) => {
                                return (
                                    <div className="col-md-3 mt-3" key={index}>
                                        <div className="card shadow border">
                                            <div className="card-img-top">
                                                <img
                                                    className="w-100"
                                                    src={`${fileUrl}uploads/member/samll/${member.image}`}
                                                    alt="Blog Post"
                                                />
                                            </div>
                                            <div className="card-body p-4">
                                                <h4 className="card-title">{member.name}</h4>
                                                <p className="card-text">
                                                    {member.job_title}
                                                </p>
                                                <a href={member.linkedin_url}>
                                                    <svg xmlns="{http://www.w3.org/2000/svg}" width="16" height="16" fill="currentColor" className="bi bi-linkedin" viewBox="0 0 16 16">
                                                        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
                                                    </svg>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            </section>
        </>
    )
}

export default Team