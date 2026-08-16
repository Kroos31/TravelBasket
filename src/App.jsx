import { useState } from 'react';

const services = [
  {
    title: 'Tour Package Planning',
    image: '/new/assets/services/pexels-wallace-chuck-4174168.jpg'
  },
  {
    title: 'Flight Booking',
    image: '/new/assets/services/pexels-pixabay-104826.jpg'
  },
  {
    title: 'Hotel Booking',
    image: '/new/assets/services/pexels-paul-ijsendoorn-444964.jpg'
  },
  {
    title: 'Corporate Packages',
    image: '/new/assets/services/pexels-andrea-piacquadio-3769138.jpg'
  }
];

const destinations = [
  { name: 'Meghalaya', image: '/new/explore/pexels-abdul-kayum-19469036.jpg' },
  { name: 'Dubai', image: '/new/explore/npic/pexels-aleksandar-pasaric-2115367.jpg' },
  { name: 'Maldives', image: '/new/explore/npic/pexels-asad-photo-maldives-1483053.jpg' },
  { name: 'Rajasthan', image: '/new/explore/pexels-flashing-moment-797824.jpg' },
  { name: 'Kerala', image: '/new/explore/pexels-godson-bright-962464.jpg' },
  { name: 'Goa', image: '/new/explore/npic/pexels-cottonbro-studio-4430322.jpg' }
];

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app">
      <nav className="navbar">
        <div className="brand">Travel Basket</div>
        <div className={`nav-links ${sidebarOpen ? 'open' : ''}`}>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#destinations">Destinations</a>
          <a href="#contact">Contact</a>
        </div>
        <button className="menu-button" onClick={() => setSidebarOpen(!sidebarOpen)}>
          ☰
        </button>
      </nav>

      <header className="hero">
        <div className="overlay">
          <h1>Travel Basket</h1>
          <p>Exploring the World's Wonders with Purpose and Passion</p>
        </div>
      </header>

      <section id="about" className="section about-section">
        <h2>About Us</h2>
        <p>
          Welcome to Travel Basket, where every journey is an adventure waiting to unfold.
          We create meaningful travel experiences that enrich lives and turn travel dreams into reality.
        </p>
      </section>

      <section id="services" className="section">
        <h2>Our Services</h2>
        <div className="card-grid">
          {services.map((service) => (
            <article key={service.title} className="card">
              <img src={service.image} alt={service.title} />
              <h3>{service.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section id="destinations" className="section">
        <h2>Preferred Destinations</h2>
        <div className="card-grid destinations-grid">
          {destinations.map((destination) => (
            <article key={destination.name} className="card destination-card">
              <img src={destination.image} alt={destination.name} />
              <h3>{destination.name}</h3>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <h2>Contact Us</h2>
        <div className="contact-card">
          <p>Phone: +91 8448102891</p>
          <p>Email: sales.travelbasket@gmail.com</p>
          <div className="social-links">
            <a href="https://www.facebook.com/share/SNr9HXeszv55oeBx/?mibextid=qi2Omg">Facebook</a>
            <a href="https://www.instagram.com/travel__basket/?igsh=b3J2M2xtYTh6dmg0">Instagram</a>
          </div>
        </div>
      </section>
    </div>
  );
}
