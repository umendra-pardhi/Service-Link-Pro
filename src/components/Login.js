import logo from "../logo.svg";
import "./login.css";
function Login() {
  return (
    <main class="form-signin w-100 m-auto">
      <form>
        {/* <img class="mb-4" src={logo} alt="" width="72" height="57"/> */}
        <h1 class="h3 mb-3 fw-normal text-light">Login</h1>

        <div class="form-floating">
          <input
            type="email"
            class="form-control"
            id="floatingInput"
            placeholder="name@example.com"
          />
          <label for="floatingInput">Email address</label>
        </div>
        <div class="form-floating">
          <input
            type="password"
            class="form-control"
            id="floatingPassword"
            placeholder="Password"
          />
          <label for="floatingPassword">Password</label>
        </div>

        <button class="btn btn-primary w-100 py-2" type="submit">
          Sign in
        </button>
        <p className="text-center text-light">or </p>
        <button class="btn btn-primary w-100 py-2" type="submit">
          Sign in with Gooogle
        </button>
        <br/>

        <div class="google-btn">
          <div class="google-icon-wrapper">
            <img
              class="google-icon"
              src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
            />
          </div>
          <p class="btn-text">
            <b>Sign in with google</b>
          </p>
        </div>
      </form>
    </main>
  );
}

export default Login;
