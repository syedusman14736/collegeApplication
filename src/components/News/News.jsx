import React from 'react'

function News() {
    return (
        <section className="blog-section pt-120 pb-120">
            <div className="container">
                <div className="section-heading text-center">
                    <h4 className="sub-heading wow fade-in-bottom" data-wow-delay="200ms"><span className="heading-icon"><i
                        className="fa-sharp fa-solid fa-bolt"></i></span>News & Blogs</h4>
                    <h2 className="section-title wow fade-in-bottom" data-wow-delay="400ms">Latest News Updates</h2>
                </div>
                <div className="row gy-lg-0 gy-4 justify-content-center post-card-2-wrap">
                    <div className="col-lg-12 col-md-6">
                        <div className="post-card-2 wow fade-in-bottom" data-wow-delay="400ms">
                            <div className="post-thumb">
                                <img src="./src/assets/images/blog/post-5.png" alt="post" />
                            </div>
                            <div className="post-content-wrap">
                                <div className="post-content">
                                    <ul className="post-meta">
                                        <li><i className="fa-sharp fa-regular fa-clock"></i>Date</li>
                                        <li><i className="fa-sharp fa-regular fa-folder"></i>News Category</li>
                                    </ul>
                                    <h3 className="title"><a href="blog-details.html">Title</a></h3>
                                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim similique odio totam, ipsum sed voluptatibus repellendus eligendi quas nihil praesentium ratione labore doloribus corporis consectetur quidem tempore dignissimos possimus? Unde, consectetur? Voluptatem nam exercitationem enim facilis dolor odit quidem, aspernatur neque nihil corporis molestiae ipsa modi labore fugit recusandae autem quia reprehenderit asperiores voluptatibus repudiandae deleniti? Fugit minima, nulla ipsam nobis explicabo quisquam nihil tempora est aspernatur doloremque, earum corrupti doloribus placeat quidem officia magni quia obcaecati rem quibusdam adipisci in laudantium neque repellat. Commodi alias corporis, architecto nesciunt quia fugiat ratione quod ipsum saepe autem, odio exercitationem magnam nobis.
                                    </p>
                                    <a href="blog-details.html" className="ed-primary-btn">Read More <i
                                        className="fa-solid fa-arrow-right"></i></a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-12 col-md-6">
                        <div className="post-card-2 wow fade-in-bottom" data-wow-delay="400ms">
                            <div className="post-thumb">
                                <img src="./src/assets/images/blog/post-5.png" alt="post" />
                            </div>
                            <div className="post-content-wrap">
                                <div className="post-content">
                                    <ul className="post-meta">
                                        <li><i className="fa-sharp fa-regular fa-clock"></i>Date</li>
                                        <li><i className="fa-sharp fa-regular fa-folder"></i>News Category</li>
                                    </ul>
                                    <h3 className="title"><a href="blog-details.html">Title</a></h3>
                                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim similique odio totam, ipsum sed voluptatibus repellendus eligendi quas nihil praesentium ratione labore doloribus corporis consectetur quidem tempore dignissimos possimus? Unde, consectetur? Voluptatem nam exercitationem enim facilis dolor odit quidem, aspernatur neque nihil corporis molestiae ipsa modi labore fugit recusandae autem quia reprehenderit asperiores voluptatibus repudiandae deleniti? Fugit minima, nulla ipsam nobis explicabo quisquam nihil tempora est aspernatur doloremque, earum corrupti doloribus placeat quidem officia magni quia obcaecati rem quibusdam adipisci in laudantium neque repellat. Commodi alias corporis, architecto nesciunt quia fugiat ratione quod ipsum saepe autem, odio exercitationem magnam nobis.
                                    </p>
                                    <a href="blog-details.html" className="ed-primary-btn">Read More <i
                                        className="fa-solid fa-arrow-right"></i></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default News