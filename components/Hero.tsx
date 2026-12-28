import HeroSlider from "./HeroSlider";

const Hero = () => {
  return (
    <section
     className="h-[80vh] min-h-[680px] lg:h-screen lg:min-h-[600px] lg:max-h-[912px] bg-hero bg-cover bg-center bg-no-repeat"
      id="home"
    >
      <div className="container mx-auto h-full">
        {/* slider */}
        <HeroSlider />
      </div>
    </section>
  );
};

export default Hero;