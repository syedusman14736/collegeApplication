import React from 'react'

function Faq() {
    return (
        <section className="faq-section pt-120 pb-120 overflow-hidden">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-12">
                        <div className="faq-img-wrap-2 wow fade-in-left" data-wow-delay="400ms">
                            <div className="faq-img-1"><img src="./src/assets/images/images/faq-img-2.png" alt="faq" /></div>
                            <div className="faq-img-2"><img src="./src/assets/images/images/faq-img-3.png" alt="faq" /></div>
                            <div className="faq-img-3"><img src="./src/assets/images/images/faq-img-4.png" alt="faq" /></div>
                            <div className="faq-text-box">
                                <h4 className="student">Instructor</h4>
                                <div className="faq-thumb-list-wrap">
                                    <ul className="faq-thumb-list">
                                        <li><img src="./src/assets/images/images/faq-thumb-1.png" alt="faq" /></li>
                                        <li><img src="./src/assets/images/images/faq-thumb-2.png" alt="faq" /></li>
                                        <li><img src="./src/assets/images/images/faq-thumb-3.png" alt="faq" /></li>
                                        <li><img src="./src/assets/images/images/faq-thumb-4.png" alt="faq" /></li>
                                        <li className="number">25+</li>
                                    </ul>
                                    <p><span>200+</span> <br />Instuctor</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-12">
                        <div className="faq-content">
                            <div className="section-heading mb-30">
                                <h4 className="sub-heading wow fade-in-bottom" data-wow-delay="200ms"><span
                                    className="heading-icon"><i className="fa-sharp fa-solid fa-bolt"></i></span>FAQs</h4>
                                <h2 className="section-title wow fade-in-bottom" data-wow-delay="400ms">Common Questions from Students</h2>
                            </div>
                            <div className="faq-accordion">
                                <div className="accordion" id="accordionExample">
                                    <div className="accordion-item wow fade-in-bottom" data-wow-delay="400ms">
                                        <h2 className="accordion-header" id="headingOne">
                                            <button className="accordion-button" type="button" data-bs-toggle="collapse"
                                                data-bs-target="#collapseOne" aria-expanded="true"
                                                aria-controls="collapseOne"><span>01.</span>Lorem ipsum dolor sit amet consectetur.</button>
                                        </h2>
                                        <div id="collapseOne" className="accordion-collapse collapse show"
                                            aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                                            <div className="accordion-body">
                                                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ad illo placeat sapiente ab voluptas velit quia. Sunt esse similique numquam, placeat necessitatibus officia aliquam et harum. Est distinctio doloribus laborum sed officia ducimus debitis asperiores alias exercitationem! At, laboriosam, vitae quia sed odit eius, velit corrupti minus molestiae repellat perspiciatis.
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item wow fade-in-bottom" data-wow-delay="200ms">
                                        <h2 className="accordion-header" id="headingTwo">
                                            <button className="accordion-button collapsed" type="button"
                                                data-bs-toggle="collapse" data-bs-target="#collapseTwo"
                                                aria-expanded="false" aria-controls="collapseTwo"><span>02.</span>Lorem ipsum dolor sit amet.</button>
                                        </h2>
                                        <div id="collapseTwo" className="accordion-collapse collapse"
                                            aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                                            <div className="accordion-body">
                                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis sit aliquid pariatur perspiciatis repellendus rerum modi velit laborum consectetur. Pariatur, vitae cupiditate vel veniam labore officia architecto suscipit officiis minus. Est, sint esse tempora minus mollitia maxime laboriosam, labore natus quod nam suscipit! Placeat, nobis asperiores. Maxime repellendus quasi minus?
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item wow fade-in-bottom" data-wow-delay="200ms">
                                        <h2 className="accordion-header" id="headingThree">
                                            <button className="accordion-button collapsed" type="button"
                                                data-bs-toggle="collapse" data-bs-target="#collapseThree"
                                                aria-expanded="false" aria-controls="collapseThree"><span>03.</span>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</button>
                                        </h2>
                                        <div id="collapseThree" className="accordion-collapse collapse"
                                            aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                                            <div className="accordion-body">
                                                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nihil quis magni ex, molestias, vel ratione sit doloremque commodi, harum ut facilis adipisci officiis exercitationem est! Voluptates unde exercitationem beatae maxime aliquid dolore, placeat esse accusamus quia dolorum ut reiciendis iste rerum. Porro autem sapiente, reprehenderit repellendus numquam voluptatibus pariatur animi.
                                            </div>
                                        </div>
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

export default Faq