

export default function Navbar({setCategory}) {
  return (
    <>
    <nav className="navbar navbar-expand-lg bg-body-tertiary" data-bs-theme="dark">
        <div className="container-fluid">
            <a className="navbar-brand" href="#">NewsMania</a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
                
                <li className="nav-item">
                  <div className="nav-link" onClick={() => setCategory("business")}>business</div>
                </li>
                <li className="nav-item">
                  <div className="nav-link" onClick={() => setCategory("crime")}>crime</div>
                </li>
                <li className="nav-item">
                  <div className="nav-link" onClick={() => setCategory("education")}>education</div>
                </li>
                <li className="nav-item">
                  <div className="nav-link" onClick={() => setCategory("entertainment")}>entertainment</div>
                </li>
                <li className="nav-item">
                  <div className="nav-link" onClick={() => setCategory("food")}>food</div>
                </li>
            </ul>
            </div>
        </div>
    </nav>
    </>
  )
}
