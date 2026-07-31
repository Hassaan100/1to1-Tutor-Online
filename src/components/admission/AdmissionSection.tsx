import Link from "next/link";
import AdmissionForm from "../form/AdmissionForm";

const AdmissionSection = () => {
    return (
        <section className="home-admission-area pt-115 pb-115">
            <div className="container">
                <div className="row">
                    <div className="col-xl-6 col-lg-6 ">
                        <div className="home-admission-copy mb-50">
                            <div className="section-area mb-35">
                                <span className="section-subtitle">Education Admissions</span>
                                <h2 className="section-title mb-25">
                                    Bridge Opportunity Gap Support Access Education!
                                </h2>
                                <p className="section-text">
                                    Maecenas Felis Tellus, dictum sed fermentum vel, various
                                    condiment dolour donec aliquot denim ut auctor molestee, era
                                    elite pharetra masa.
                                </p>
                            </div>
                            <div className="home-admission-points mb-35">
                                <div className="row">
                                    <div className="col-sm-6">
                                        <span>
                                            <i className="fa-regular fa-check"></i>Teach your way
                                        </span>
                                    </div>
                                    <div className="col-sm-6">
                                        <span>
                                            <i className="fa-regular fa-check"></i>Record your video
                                        </span>
                                    </div>
                                    <div className="col-sm-6">
                                        <span>
                                            <i className="fa-regular fa-check"></i>Plan your
                                            curriculum
                                        </span>
                                    </div>
                                    <div className="col-sm-6">
                                        <span>
                                            <i className="fa-regular fa-check"></i>Launch your course
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="home-admission-button">
                                <Link
                                    href="/sign-up"
                                        className="theme-btn theme-btn-medium"
                                >
                                    Apply Now<i className="fa-light fa-arrow-up-right"></i>
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-6 col-lg-6">
                        <div className="home-admission-form mb-50">
                            <h5 className="home-admission-form-title">Start your application</h5>
                            <AdmissionForm />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AdmissionSection;
