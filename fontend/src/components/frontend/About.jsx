import Footer from "../../components/common/Footer"
import Header from "../../components/common/Header"
import Hero from "../../components/common/Hero"
import { default as AboutNew } from "../../components/common/About"
import Team from "../common/Team"

const About = () => {
    return (
        <>
            <Header />
            <main>
                {/* Hero Section */}
                <Hero
                    perHeading='Quality. Integrity. Value.'
                    heading='About Us'
                    text='We excel at transforming visions into reality through outstanding.'
                />
                {/* About Page */}
                <AboutNew />
                {/* Our Team */}
                <Team />
            </main>
            <Footer />
        </>
    )
}

export default About