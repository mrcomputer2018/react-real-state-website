import About from "./components/About"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import Header from "./components/Hero"
import Projects from "./components/Projects"
import Testimonials from "./components/Testimonials"

function App() {
    return (
        <div className="w-full overflow-hidden scroll-smooth">
            <Header/>

            <About/>

            <Projects/>

            <Testimonials/>

            <Contact/>

            <Footer />
        </div>
    )
}

export default App
