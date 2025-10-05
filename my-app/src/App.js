
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function App() {
  return (
    <div className="App">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand" href="#">
            MyReactApp
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link active" href="#">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Heading */}
      <div className="container text-center my-5">
        <h1 className="display-5 fw-bold text-primary">
          Welcome to My React Bootstrap Page
        </h1>
        <p className="lead text-muted">
          This is a simple React page built using Bootstrap components.
        </p>
      </div>

      {/* Cards Section */}
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100">
              <img
                src="https://via.placeholder.com/300x200"
                className="card-img-top"
                alt="Card 1"
              />
              <div className="card-body">
                <h5 className="card-title">Card One</h5>
                <p className="card-text">
                  This is a Bootstrap card inside a React component.
                </p>
                <button className="btn btn-primary">Learn More</button>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100">
              <img
                src="https://via.placeholder.com/300x200"
                className="card-img-top"
                alt="Card 2"
              />
              <div className="card-body">
                <h5 className="card-title">Card Two</h5>
                <p className="card-text">
                  Bootstrap makes layout and design super easy.
                </p>
                <button className="btn btn-success">Learn More</button>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100">
              <img
                src="https://via.placeholder.com/300x200"
                className="card-img-top"
                alt="Card 3"
              />
              <div className="card-body">
                <h5 className="card-title">Card Three</h5>
                <p className="card-text">
                  Each card adjusts automatically on smaller screens.
                </p>
                <button className="btn btn-danger">Learn More</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
