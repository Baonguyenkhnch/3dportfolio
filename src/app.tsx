import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import {
  About,
  Contact,
  Experience,
  Feedbacks,
  Hero,
  Navbar,
  Tech,
  TopBar,
  Works,
  StarsCanvas,
} from "./components";
import ThemeSwitcher from "./components/theme-switcher";
import QuizGame from "./components/quiz-game";
import MusicPlayer from "./components/music-player";
import Banner from "./components/banner";
import Footer from "./components/footer";

// App
const App = () => {
  const [hide, setHide] = useState(true);

  return (
    <BrowserRouter>
      <TopBar />
      <Banner hide={hide} setHide={setHide} />
      <div className="relative z-0 bg-primary">
        <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
          <Navbar hide={hide} />
          <Hero />
        </div>
        <About />
        <Experience />
        <Tech />
        <Works />
        <Feedbacks />

        {/* Contact */}
        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>
        <Footer />
        
        {/* Additional Features */}
        <ThemeSwitcher />
        <QuizGame />
        <MusicPlayer />
      </div>
    </BrowserRouter>
  );
};

export default App;
