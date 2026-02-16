export default function Card({ item }) {
  return (
    <div className="card">
      <img src={item.img} alt={item.name} />
      <h3>{item.name}</h3>
      <p>{item.class}</p>
      <p>{item.hobbies}</p>
    </div>
  );
}

