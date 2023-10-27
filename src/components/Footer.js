import "./Footer.css";

import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer class="footer mt-5">
            <div class="container">
                <div class="row justify-content-center">
                    <div className="col-md-4 text-center ">
                        <h2 class="footer-heading mb-1"><a href="#" class="logo">Service Link Pro</a></h2>
                        <p>Service Link pro is a</p>
                    </div>
                    <div class="col-md-4 text-center ">

                        <p class="menu">
                            <Link to="/" >Home</Link>
                            <Link to="/sp" >Services</Link>
                            <Link to="/about" >About</Link>
                            <Link to="/contact" >Contact</Link>
                        </p>
                        <ul class="ftco-footer-social p-0">
                            <li class="ftco-animate"><a target="blank" href="#" data-toggle="tooltip" data-placement="top" title="Twitter"><i class="bi bi-github"></i></a></li>
                            <li class="ftco-animate"><a target="blank" href="#" data-toggle="tooltip" data-placement="top" title="Facebook"><i class="bi bi-instagram"></i></a></li>
                            <li class="ftco-animate"><a target="blank" href="#" data-toggle="tooltip" data-placement="top" title="Instagram"><i class="bi bi-facebook"></i></a></li>
                        </ul>
                    </div>
                    <div className="col-md-4 text-center ps-5">
                        <form>
                            <h5 className="mb-4" style={{color:'#fff'}}>Subscribe to our newsletter</h5>
                            <div class="d-flex flex-column flex-sm-row w-100 gap-2">
                                <label for="newsletter1" class="visually-hidden">Email address</label>
                                <input id="newsletter1" type="text" class="form-control" placeholder="Email address"/>
                                    <button class="btn btn-outline-danger" type="button">Subscribe</button>
                            </div>
                        </form>
                    </div>
                </div>

            </div>
            <div class="row mt-5 bg-dark pt-3">
                <div class="col-md-12 text-center">
                    <p class="copyright">
                        Copyright &copy;2023 Service Link Pro | Devloped by <a href="https://umendrapardhi.web.app" target="_blank">Umendra Pardhi</a>
                    </p>
                </div>
            </div>

        </footer>
    );
}

export default Footer;
