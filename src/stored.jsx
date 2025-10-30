function Header() {
  return <h1 className="title">Italian Foods...</h1>;
}
function Main() {
  const [foods, setFoods] = useState([...data]);
  return (
    <div className="foods-container">
      {foods.length > 0 &&
        foods.map((food) => (
          <PizzaCard
            name={food.name}
            ingredients={food.ingredients}
            photoName={food.photoName}
            price={food.price}
            soldOut={food.soldOut}
            key={food.name}
          ></PizzaCard>
        ))}
    </div>
  );
}
function Footer({ customProp }) {
  customProp = null;
  console.log(customProp);
  const currentTime = new Date().getHours();
  return React.createElement(
    'footer',
    null,
    currentTime >= 10 && currentTime < 20
      ? "We're currently open!"
      : "We're closed, come tommorow"
  );
}
function PizzaCard({ name, ingredients, photoName, price, soldOut }) {
  return (
    <div className={`food-card ${soldOut ? 'sold-out' : ''}`}>
      <div className="food-image">
        <img src={new URL(`${photoName}`, import.meta.url).href} alt={name} />
      </div>
      <div className="food-details">
        <h4 className="food-name">{name}</h4>
        <p className="food-ingredients">{ingredients}</p>
        <p className="food-price">{price}</p>
      </div>
    </div>
  );
}
