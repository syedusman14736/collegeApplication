import React from 'react'

function Hero() {
    return (
        <section className="hero-section-2 overflow-hidden py-2">
            <div className="hero-bg-wrap">
                <div className="hero-bg"><img src="./src/assets/images/bg-img/hero-bg.png" alt="hero" /></div>
                <div className="hero-bg-shape"><img src="./src/assets/images/shapes/hero-bg-shape.png" alt="hero" /></div>
                <div className="faq-text-box">
                    <h4 className="student">Instructor</h4>
                    <div className="faq-thumb-list-wrap">
                        <ul className="faq-thumb-list">
                            <li><img src="./src/assets/images/images/faq-thumb-1.png" alt="faq" /></li>
                            <li><img src="./src/assets/images/images/faq-thumb-2.png" alt="faq" /></li>
                            <li><img src="./src/assets/images/images/faq-thumb-3.png" alt="faq" /></li>
                            <li><img src="./src/assets/images/images/faq-thumb-4.png" alt="faq" /></li>
                            <li><img src="./src/assets/images/images/faq-thumb-5.png" alt="faq" /></li>
                            <li className="number">+</li>
                        </ul>
                        <p><span>200+</span> <br />Instuctor</p>
                    </div>
                </div>
                <div className="hero-text-box">
                    <div className="icon"><i className="fa-solid fa-user"></i></div>
                    <div className="content">
                        <h5 className="text-title">150K</h5>
                        <span>Assisted Students</span>
                    </div>
                </div>
            </div>
            <div className="shapes">
                <div className="shape shape-1"><img src="./src/assets/images/shapes/hero-shape-11.png" alt="shape" /></div>
                <div className="shape shape-2"><img src="./src/assets/images/shapes/hero-shape-12.png" alt="shape" /></div>
            </div>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-7 col-md-12">
                        <div className="hero-content-2">
                            <div className="section-heading mb-20">
                                <h4 className="sub-heading wow fade-in-bottom" data-wow-delay="200ms"><span
                                    className="heading-icon"><i className="fa-sharp fa-solid fa-bolt"></i></span>Welcome to
                                    FG Inter College</h4>
                                <h2 className="section-title wow fade-in-bottom" data-wow-delay="400ms">Your Journey to
                                    <br />Excellence <span>Starts Here</span>
                                </h2>
                            </div>
                            <p className="desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus
                                <br /> nec ullamcorper mattis
                            </p>
                            <div className="about-counter-items mb-0 wow fade-in-bottom" data-wow-delay="600ms">
                                <div className="about-counter-item">
                                    <div className="icon"><img src="./src/assets/images/icon/about-1.png" alt="about" /></div>
                                    <div className="content">
                                        <h3 className="title"><span className="odometer" data-count="9.5"></span><span
                                            className="number">K+</span></h3>
                                        <p>Lorem ipsum dolor sit. <br />Lorem, ipsum.</p>
                                    </div>
                                </div>
                                <div className="about-counter-item">
                                    <div className="icon"><img src="./src/assets/images/icon/about-2.png" alt="about" /></div>
                                    <div className="content">
                                        <h3 className="title"><span className="odometer" data-count="15.5">0</span><span
                                            className="number">K+</span></h3>
                                        <p>Lorem ipsum dolor sit. <br />Lorem, ipsum.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero