import { Link } from 'react-router-dom';
import { DishGreekSalad, DishBruchetta, DishLemonDessert, ArrowIcon } from './art/Art.jsx';
import Reveal from './Reveal.jsx';
import './Specials.css';

const FEATURED = {
  id: 'greek-salad',
  title: 'Greek Salad',
  subtitle: 'The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese.',
  price: '$12.99',
  art: DishGreekSalad,
};

const SIDES = [
  {
    id: 'bruchetta',
    title: 'Bruschetta',
    subtitle: 'Toasted bread, topped with tomatoes, fresh basil, and a drizzle of our house-made olive oil.',
    price: '$8.99',
    art: DishBruchetta,
  },
  {
    id: 'lemon-dessert',
    title: 'Lemon Dessert',
    subtitle: 'A zesty lemon tart with a buttery shortbread crust, finished with a light meringue.',
    price: '$6.99',
    art: DishLemonDessert,
  },
];

export default function Specials() {
  return (
    <section className="section section--cream-soft specials" aria-labelledby="specials-heading">
      <div className="container">
        <div className="section-head">
          <div className="section-head__copy">
            <p className="eyebrow rise delay-1" aria-hidden="true">This week</p>
            <h2 id="specials-heading" className="h2">
              <span className="h-line"><span>Weekly specials</span></span>
            </h2>
            <p className="lead">
              What our chefs are loving right now — seasonal, honest, and made
              from scratch every morning.
            </p>
          </div>
          <Link to="/menu" className="btn btn--dark">
            Full Menu <ArrowIcon />
          </Link>
        </div>

        <div className="specials-layout">
          {/* Featured dish — large, editorial */}
          <Reveal className="special-featured" threshold={0.12}>
            <article className="special-featured__card" aria-label={FEATURED.title}>
              <div className="special-featured__art">
                <FEATURED.art />
              </div>
              <div className="special-featured__body">
                <span className="special-featured__tag">Chef&rsquo;s pick</span>
                <h3 className="h2">{FEATURED.title}</h3>
                <p className="special-featured__price">{FEATURED.price}</p>
                <p className="lead">{FEATURED.subtitle}</p>
                <Link to="/booking" className="text-link">
                  Order a delivery <ArrowIcon />
                </Link>
              </div>
            </article>
          </Reveal>

          {/* Side dishes — two smaller cards */}
          <div className="special-sides">
            {SIDES.map((item, i) => (
              <Reveal key={item.id} delay={i * 120} threshold={0.12}>
                <article className="special-side" aria-label={item.title}>
                  <div className="special-side__art">
                    <item.art />
                  </div>
                  <div className="special-side__body">
                    <div className="special-side__header">
                      <h3 className="h3">{item.title}</h3>
                      <span className="special-side__price">{item.price}</span>
                    </div>
                    <p>{item.subtitle}</p>
                    <Link to="/booking" className="text-link">
                      Order <ArrowIcon />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}