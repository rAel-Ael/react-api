import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
const APIURL = 'https://lanciweb.github.io/demo/api/actresses/'
import { useEffect } from "react";
import { useState } from "react";

function App() {
  const [actresses, setActresses] = useState([]); //salvataggio dei dati che riceve la fetch
  const fetchActresses = () => {
    return fetch(APIURL)
      .then(response => response.json())    //questa uguale a quella che facevamo in js senza x
      .then(data => {
        return data;
      });
  };
  useEffect(() => {
    fetchActresses()
      .then(data => {
        console.log(data);
        setActresses(data);
      })
    
  },);

  return (
  
  <div>
    <header className="topbar">
      <h4>Wonderful Cast</h4>
    </header>
    
    <section className="title-section">
      <h1>Actors</h1>
      <p>List of actors fetched from an API</p>
    </section>
    <div className="container">
      <div className="row g-4 justify-content-center">
        {actresses.map(actress => (
          <div
            className="col-12 col-sm-6 col-md-4"
            key={actress.id}
          >
            <div className="card h-100 shadow-lg border-0">
              <img
                src={actress.image}
                alt={actress.name}
                className="card-img-top"
              />
              <div className="card-body text-center bg-dark text-white">
                <h2 className="card-title fw-bold mb-3">
                  {actress.name}
                </h2>
                <p className="card-text">
                  <strong>Anno nascita:</strong>
                  <br />
                  {actress.birth_year}
                </p>
                <p className="card-text">
                  <strong>Nazionalità:</strong>
                  <br />
                  {actress.nationality}
                </p>
                <p className="card-text">
                  <strong>Biografia:</strong>
                  <br />
                  {actress.biography}
                </p>
                <p className="card-text">
                  <strong>Riconoscimenti:</strong>
                  <br />
                  {actress.awards}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);
}
export default App; 
