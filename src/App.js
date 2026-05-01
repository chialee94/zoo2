import './styles.css';
import { animals } from './animals';
import AnimalCard from './AnimalCard';

function App() {
  return (
    <>
      {/* NAV */}
      <nav>
        <ul className="menu">
          <li><a href="#animals">Animals</a></li>
          <li><a href="#membership">Membership</a></li>
          <li><a href="#booking">Booking</a></li>
        </ul>
      </nav>

      <h1>Zoo Membership & Booking System</h1>

      {/* Animals Section */}
      <section id="animals">
        <h2>Available Animals</h2>
        <ul id="animal-list">
  {animals.map(animal => (
    <AnimalCard
      key={animal.id}
      name={animal.name}
      species={animal.species}
      status={animal.status}
      health={animal.health}
    />
  ))}
</ul>
      </section>

      {/* Membership */}
      <section id="membership">
        <h2>Membership Registration</h2>

        <form id="membership-form">
          <input placeholder="Name" />
          <input placeholder="Email" />
          <select>
            <option>Individual</option>
            <option>Family</option>
            <option>Senior</option>
          </select>
          <input type="date" />
          <input type="tel" placeholder="Emergency Contact" />
          <input type="submit" />
        </form>
      </section>

      {/* Booking */}
      <section id="booking">
        <h2>Animal Encounter Booking</h2>

        <form id="booking-form">
          <input placeholder="Name" />
          <input type="date" />
          <input type="time" />
          <input type="number" min="1" max="20" />
          <input type="submit" />
        </form>
      </section>
    </>
  );
}

export default App;