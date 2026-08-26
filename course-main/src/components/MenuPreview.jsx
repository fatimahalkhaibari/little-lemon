import { Link } from 'react-router-dom';
import { ArrowIcon, DishGreekSalad, DishBruchetta, DishLemonDessert, CitrusSlice } from './art/Art.jsx';
import './MenuPreview.css';

const DISHES = [
  {
    name: 'Greek Salad',
    desc: 'Crisp lettuce, peppers, olives, Chicago-style feta',
    price: '12.99',
    art: DishGreekSalad,
  },
  {
    name: 'Bruschetta',
    desc: 'Toasted bread, vine tomatoes, fresh basil',
    price: '8.99',
    art: DishBruchetta,
  },
  {
    name: 'Lemon Dessert',
    desc: 'Zesty lemon tart with shortbread & meringue',
    price: '6.99',
    art: DishLemonDessert,
  },
  {
    name: 'Grilled Lemon Chicken',
    desc: 'Citrus-marinated chicken with lemon potatoes',
    price: '18',
    art: CitrusSlice,
  },
  {
    name: 'Seafood Orzo',
    desc: 'Shrimp, mussels & saffron orzo in tomato broth',
    price: '21',
    art: CitrusSlice,
  },
  {
    name: 'Greek Yogurt & Honey',
    desc: 'Thick yogurt, wildflower honey, pistachios',
    price: '5.5',
    art: CitrusSlice,
  },
  {
    name: 'Baklava',
    desc: 'Layers of filo, walnuts and citrus syrup',
    price: '6',
    art: CitrusSlice,
  },
];

export default function MenuPreview() {
  return (
    <section className="menu-preview section--dark" aria-labelledby="preview-heading">
      <div className="container">
        <div className="section-head">
          <div className="section-head__copy">
            <p className="eyebrow eyebrow--light" aria-hidden="true">From the kitchen</p>
            <h2 id="preview-heading" className="h2">
              Made slowly. Served warmly.
            </h2>
          </div>
          <Link to="/menu" className="text-link text-link--light">
            Full menu <ArrowIcon />
          </Link>
        </div>
      </div>

      {/* Horizontally scrollable strip of dishes */}
      <div className="preview-track" role="list" aria-label="Menu highlights">
        {DISHES.map((dish) => (
          <Link
            to="/menu"
            key={dish.name}
            role="listitem"
            className="preview-card"
            aria-label={`${dish.name} — $${dish.price}`}
          >
            <span className="preview-card__plate">
              <dish.art />
            </span>
            <span className="preview-card__body">
              <span className="preview-card__name">{dish.name}</span>
              <span className="preview-card__desc">{dish.desc}</span>
              <span className="preview-card__price">${dish.price}</span>
            </span>
          </Link>
        ))}
      </div>

      <p className="container preview-hint" aria-hidden="true">
        <span className="preview-hint__line" />
        Scroll to explore
        <span className="preview-hint__arrow">→</span>
      </p>
    </section>
  );
}