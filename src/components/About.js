import './About.css'
import {Link} from 'react-router-dom'
function About() {
    return (
        <>
            <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">About</li>
                </ol>
            </nav>
            <h1>
                About Us
            </h1>
        </>
    );
}

export default About;