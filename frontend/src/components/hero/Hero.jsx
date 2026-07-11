import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";
import HeroBanner from "./HeroBanner";
import "./Hero.css";

const Hero = () => {
    return (
        <section className="hero-section">
            <HeroBackground />

            <div className="hero-container">
                <div className="hero-left">
                    <HeroContent />
                    <HeroButtons />
                    <HeroStats />
                </div>

                <div className="hero-right">
                    <HeroBanner />
                </div>
            </div>
        </section>
    );
};

export default Hero;