import React from 'react'

function Reviews() {
    return (
        <section className="testimonial-section pt-120 pb-120">
            <div className="shapes">
                <div className="shape-1"><img src="./src/assets/images/shapes/testi-shape-1.png" alt="testi" /></div>
                <div className="shape-2"><img src="./src/assets/images/shapes/testi-shape-2.png" alt="testi" /></div>
            </div>
            <div className="container">
                <div className="section-heading white-content text-center">
                    <h4 className="sub-heading wow fade-in-bottom" data-wow-delay="200ms"><span className="heading-icon"><i
                        className="fa-sharp fa-solid fa-bolt"></i></span>Our Testimonials</h4>
                    <h2 className="section-title wow fade-in-bottom" data-wow-delay="400ms">What Students Think and Say About
                        Us</h2>
                </div>
                <div className="testi-carousel-3 swiper">
                    <div className="swiper-wrapper">
                        <div className="swiper-slide">
                            <div className="testi-item">
                                <h3 className="title">Interactive Learning Experience</h3>
                                <p>"I've been thoroughly impressed with how engaging and interactive the courses are on this
                                    platform. The use of multimedia, quizzes, and live sessions makes learning enjoyable and
                                    keeps me motivated.”</p>
                                <div className="testi-author">
                                    <div className="author-img">
                                        <img src="./src/assets/images/images/testi-author-1.png" alt="testi" />
                                    </div>
                                    <h4 className="name">Markus Adina <span>Writer</span></h4>
                                </div>
                            </div>
                        </div>
                        <div className="swiper-slide">
                            <div className="testi-item">
                                <h3 className="title">Exceptional Instructor Support</h3>
                                <p>"I've been thoroughly impressed with how engaging and interactive the courses are on this
                                    platform. The use of multimedia, quizzes, and live sessions makes learning enjoyable and
                                    keeps me motivated.”</p>
                                <div className="testi-author">
                                    <div className="author-img">
                                        <img src="./src/assets/images/images/testi-author-2.png" alt="testi" />
                                    </div>
                                    <h4 className="name">Markus Adina <span>Writer</span></h4>
                                </div>
                            </div>
                        </div>
                        <div className="swiper-slide">
                            <div className="testi-item">
                                <h3 className="title">Need Personalized Learning</h3>
                                <p>"I've been thoroughly impressed with how engaging and interactive the courses are on this
                                    platform. The use of multimedia, quizzes, and live sessions makes learning enjoyable and
                                    keeps me motivated.”</p>
                                <div className="testi-author">
                                    <div className="author-img">
                                        <img src="./src/assets/images/images/testi-author-4.png" alt="testi" />
                                    </div>
                                    <h4 className="name">Markus Adina <span>Writer</span></h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Reviews