const Hero = ({ perHeading, heading, text }) => {
    return (
        <>
            <section className='section-7'>
                <div className='hero d-flex align-items-center justify-content-center'>
                    <div className="container">
                        <div className="text-left">
                            <span>{perHeading}</span>
                            <h1>{heading}</h1>
                            <p>
                                {text}
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Hero