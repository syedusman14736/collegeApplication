import Footer from "../../components/Footer/Footer"
import Header from "../../components/header/Header"
import Navbar from "../../components/Navbar/Navbar"
import Topbar from "../../components/topbar/Topbar"

function Admission() {
    return (
        <>
            <Header>
                <Topbar />
                <Navbar />
            </Header>

            <section className="page-header">
                <div className="bg-item">
                    <div className="overlay"></div>
                    <div className="shapes">
                        <div className="shape shape-1"><img src="/src/assets/images/shapes/page-header-shape-1.png" alt="shape" /></div>
                        <div className="shape shape-2"><img src="/src/assets/images/shapes/page-header-shape-2.png" alt="shape" /></div>
                        <div className="shape shape-3"><img src="/src/assets/images/shapes/page-header-shape-3.png" alt="shape" /></div>
                    </div>
                </div>
                <div className="container">
                    <div className="page-header-content">
                        <h1 className="title">Admission</h1>
                        <h4 className="sub-title"><a className="home" href="index.html">Home </a><span className="icon">/</span><a className="inner-page" href="contact.html"> Admission</a></h4>
                    </div>
                </div>
            </section>

            <section class="contact-section pt-120 pb-120">
                <div class="container">
                    <div class="row gy-lg-0 gy-5">
                        <div class="col-lg-12">
                            <div class="blog-contact-form contact-form">
                                <h2 class="title mb-0">Admission Form</h2>
                                <p class="mb-30 mt-10">Fill-up The Form</p>
                                <div class="request-form">
                                    <form action="mail.php" method="post" id="ajax_contact" class="form-horizontal">
                                        <div class="form-group row">
                                            <div class="col-md-6">
                                                <div class="form-item">
                                                    <input type="text" class="form-control" placeholder="Name" />
                                                    <div class="icon"><i class="fa-regular fa-user"></i></div>
                                                </div>
                                            </div>
                                            <div class="col-md-6">
                                                <div class="form-item">
                                                    <input type="text" class="form-control" placeholder="Father Name" />
                                                    <div class="icon"><i class="fa-regular fa-user"></i></div>
                                                </div>
                                            </div>
                                            <div class="col-md-6">
                                                <div class="form-item">
                                                    <input type="number" class="form-control" placeholder="Whatsapp Number" />
                                                    <div class="icon"><i style={{ color: 'var(--ed-color-text-body)' }} class="fa-sharp fa-solid fa-phone"></i></div>
                                                </div>
                                            </div>
                                            <div class="col-md-6">
                                                <div class="form-item">
                                                    <input type="number" class="form-control" placeholder="SSC Marks" />
                                                    <div class="icon"><i style={{ color: 'var(--ed-color-text-body)' }} class="fa-solid fa-marker"></i></div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="form-group row">
                                            <div class="col-md-12">
                                                <div class="form-item">
                                                    <input type="email" class="form-control" placeholder="Email" />
                                                    <div class="icon"><i class="fa-sharp fa-regular fa-envelope"></i></div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="submit-btn">
                                            <button id="submit" class="ed-primary-btn" type="submit">Submit Form</button>
                                        </div>
                                    </form>
                                    <div id="form-messages" class="alert mt-20"></div>
                                </div>
                            </div>
                        </div>

                        {/* <div class="col-lg-5 col-md-12">
                            <div class="contact-content">
                                <div class="contact-top">
                                    <h3 class="title">Information</h3>
                                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic, deleniti!.</p>
                                </div>
                                <div class="contact-list">
                                    <div class="list-item">
                                        <div class="icon">
                                            <i style={{ color: "var(--ed-color-theme-primary)" }} class="fa-sharp fa-solid fa-phone"></i>
                                        </div>
                                        <div class="content">
                                            <h4 class="title">Phone Number & Email</h4>
                                            <span><a href="tel:+65485965789">+92-1233423213</a></span>
                                            <span><a href="mailto:hello@edcare.com">hello@email.com</a></span>
                                        </div>
                                    </div>
                                    <div class="list-item">
                                        <div class="icon">
                                            <i class="fa-sharp fa-solid fa-location-dot"></i>
                                        </div>
                                        <div class="content">
                                            <h4 class="title">Our College Address</h4>
                                            <p>Lorem ipsum dolor sit amet. <br />Karachi, Pakistan</p>
                                        </div>
                                    </div>
                                    <div class="list-item">
                                        <div class="icon">
                                            <i class="fa-sharp fa-solid fa-clock"></i>
                                        </div>
                                        <div class="content">
                                            <h4 class="title">Official Work Time</h4>
                                            <span>Monday - Friday: 09:00 - 20:00</span>
                                            <span>Sunday & Saturday: 10:30 - 22:00</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div> */}
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default Admission