import { Link } from 'react-router-dom';
import { ArrowIcon, DishGreekSalad, DishBruchetta, DishLemonDessert } from '../components/art/Art.jsx';
import './Menu.css';

const STARTERS = [
  { name: 'Olive Tapenade & Flatbread', price: '8', desc: 'House-baked flatbread with kalamata olive tapenade' },
  { name: 'Feta Mezze Board', price: '10', desc: 'Feta, honey, walnuts, figs and grilled pita' },
  { name: 'Lemon & Herb Soup', price: '7', desc: 'Slow-simmered broth with lemon zest and fresh dill' },
];

const MAINS = [
  { name: 'Greek Salad', price: '12.99', desc: 'Crisp lettuce, peppers, olives, Chicago-style feta' },
  { name: 'Bruschetta', price: '8.99', desc: 'Toasted bread, vine tomatoes, fresh basil' },
  { name: 'Grilled Lemon Chicken', price: '18', desc: 'Citrus-marinated chicken with lemon potatoes' },
  { name: 'Seafood Orzo', price: '21', desc: 'Shrimp, mussels and saffron orzo in tomato broth' },
];

const DESSERTS = [
  { name: 'Lemon Dessert', price: '6.99', desc: 'Zesty lemon tart with shortbread crust and meringue' },
  { name: 'Greek Yogurt & Honey', price: '5.5', desc: 'Thick yogurt, wildflower honey and pistachios' },
  { name: 'Baklava', price: '6', desc: 'Layers of filo, walnuts and citrus syrup' },
];

const DRINKS = [
  { name: 'Fresh Lemonade', price: '4.5', desc: 'House-made, sweetened with local honey' },
  { name: 'Greek Coffee', price: '3.5', desc: 'Strong and slow-brewed, the Mediterranean way' },
  { name: 'House White Wine', price: '8', desc: 'Crisp Greek Moschofilero, glass pour' },
];

const CATEGORIES = [
  { title: 'Starters', items: STARTERS },
  { title: 'Mains', items: MAINS },
  { title: 'Desserts', items: DESSERTS },
  { title: 'Drinks', items: DRINKS },
];

export default function MenuPage() {
  return (
    <>
      <section className="menu-hero" aria-labelledby="menu-heading">
        <div className="container menu-hero-inner">
          <p className="eyebrow eyebrow--light">Seasonal menu</p>
          <h1 id="menu-heading" className="display">
            Simple, honest, Mediterranean
          </h1>
          <p className="lead">
            Everything changes with the seasons — nothing changes in the way we
            make it. From our hands to your table.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="featured-grid">
            <FeaturedDish name="Greek Salad" price="12.99" Art={DishGreekSalad} />
            <FeaturedDish name="Bruschetta" price="8.99" Art={DishBruchetta} />
            <FeaturedDish name="Lemon Dessert" price="6.99" Art={DishLemonDessert} />
          </div>

          <div className="menu-sections">
            {CATEGORIES.map((cat) => (
              <div key={cat.title} className="menu-category">
                <h2 className="h2">{cat.title}</h2>
                <ul className="menu-list">
                  {cat.items.map((item) => (
                    <li key={item.name} className="menu-item">
                      <div className="menu-item-head">
                        <span className="menu-item-name">{item.name}</span>
                        <span className="menu-item-price">${item.price}</span>
                      </div>
                      <p className="menu-item-desc">{item.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="menu-note">
            <p>
              Planning a special evening? Let us help you choose.
            </p>
            <Link to="/booking" className="btn btn--dark">
              Reserve a Table <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function FeaturedDish({ name, price, Art }) {
  return (
    <article className="card featured">
      <div className="featured-art">
        <Art />
      </div>
      <div className="featured-body">
        <h3 className="h3">{name}</h3>
        <span className="featured-price">${price}</span>
      </div>
    </article>
  );
}
