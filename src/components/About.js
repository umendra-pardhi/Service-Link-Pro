import './About.css'
import {Link} from 'react-router-dom'
function About() {
    return (
        <>
      <div class="jumbotron py-5">
        <div class="container top z-3">
          <div className="d-flex justify-content-center align-items-center">
            <div className="flex-column justify-content-center">
              <h1 class="display-3 text-light">ABOUT US</h1>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center">
                  <li className="breadcrumb-item">
                    <Link to="/">Home</Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    About
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div class="container">
        <div class="m-5 text-center">
          <h2 class="text-info">Service Link Pro</h2>
        </div>
        <div className="row justify-content-center text-center gap-5">
          <div className="col-6 card p-5 bg-info text-dark border-5">
            <p>Service Link Pro platform offers a seamless interface that connects clients with an extensive network of skilled service providers, making it easier than ever to get the help you need.</p>
          </div>
          
        </div>
      </div>
    </>
    );
}

export default About;