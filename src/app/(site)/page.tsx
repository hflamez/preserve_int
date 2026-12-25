import {
  FeaturedProjectSection,
  HomeHero,
  IntroSection,
  Marquee,
  PartnerSection,
  TestimoniesSection,
  WorkSection,
} from '@/features/home';

const HomePage = () => {
  return (
    <>
      <HomeHero />
      <Marquee />
      <IntroSection />
      <WorkSection />
      <FeaturedProjectSection />
      <TestimoniesSection />
      <PartnerSection />
    </>
  );
};

export default HomePage;
