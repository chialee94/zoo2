function AnimalCard({ name, species, status, health }) {
  return (
    <li className="animal-card">
      {name} ({species}) - {status} - {health}
    </li>
  );
}

export default AnimalCard;