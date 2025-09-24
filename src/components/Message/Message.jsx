import React from 'react'

function Message() {
    return (
        <section className="cta-section pt-140 pb-140">
            <div className="shapes">
                <div className="shape-1"><img src="./src/assets/images/shapes/dot-shape.png" alt="shape" /></div>
            </div>
            <div className="container">
                <div className="cta-content">
                    <h2 className="title wow fade-in-bottom" data-wow-delay="200ms">Principal's Message</h2>
                    <p className="wow fade-in-bottom" data-wow-delay="400ms">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Libero, reprehenderit, adipisci minus accusamus qui corrupti laudantium velit est quo placeat magni ab ipsum. Consectetur sunt veritatis, deleniti beatae unde a ducimus quos, hic totam recusandae velit inventore dolorem repudiandae voluptatibus ad quas sint commodi blanditiis nulla expedita consequuntur id reiciendis quibusdam! Placeat, at! Tenetur eveniet nihil debitis provident rerum commodi saepe aspernatur error officia, maiores quae culpa consectetur repellendus quod a. Sint cumque odio exercitationem delectus repudiandae magnam assumenda, neque sed nesciunt officiis provident, ex ad, alias voluptatibus necessitatibus eos ipsum maxime a voluptate explicabo tenetur nam error qui illo!</p>
                    <div className="cta-btn-wrap wow fade-in-bottom" data-wow-delay="500ms">
                        <a href="contact.html" className="ed-primary-btn cta-btn">Explore More<i
                            className="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Message