import Hero from '../components/Hero.jsx';
import Specials from '../components/Specials.jsx';
import MenuPreview from '../components/MenuPreview.jsx';
import Reviews from '../components/Reviews.jsx';
import StorySection from '../components/StorySection.jsx';
import SignatureMoment from '../components/SignatureMoment.jsx';
import ReservationCta from '../components/ReservationCta.jsx';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Specials />
      <MenuPreview />
      <Reviews />
      <StorySection />
      <SignatureMoment />
      <ReservationCta />
    </>
  );
}