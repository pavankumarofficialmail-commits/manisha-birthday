import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useRef, useState } from "react";
import "./App.css";
import CelebrationPage from "./components/CelebrationPage";
import Countdown from "./components/Countdown";
import Effects from "./components/Effects";
import Gallery from "./components/Gallery";
import Hearts from "./components/Hearts";
import MessageCard from "./components/MessageCard";
import MusicPlayer from "./components/MusicPlayer";

gsap.registerPlugin(ScrollToPlugin);

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [birthdayReached, setBirthdayReached] = useState(() => {
    return localStorage.getItem("birthdayReached") === "true";
  });
  const [showEffects, setShowEffects] = useState(false);

  const page1Ref = useRef(null);
  const page2Ref = useRef(null);
  const page3Ref = useRef(null);
  const page4Ref = useRef(null);
  const musicPlayerRef = useRef(null);

  const goToPage = (page) => {
    const refs = { 1: page1Ref, 2: page2Ref, 3: page3Ref, 4: page4Ref };
    gsap.to(refs[currentPage].current, {
      opacity: 0,
      duration: 0.4,
      onComplete: () => {
        setCurrentPage(page);
        gsap.fromTo(
          refs[page].current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6 }
        );
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
    });
  };

  const handleBirthdayReached = () => {
    setBirthdayReached(true);
    localStorage.setItem("birthdayReached", "true");
    setShowEffects(true);
    setTimeout(() => setShowEffects(false), 8000);
  };

  return (
    <div className="app">
      <MusicPlayer ref={musicPlayerRef} />
      <Hearts />

      {/* PAGE 1 — HERO */}
      <div
        ref={page1Ref}
        className={`page ${currentPage === 1 ? "active" : ""}`}
        style={{ visibility: currentPage === 1 ? "visible" : "hidden" }}
      >
        <section className="hero hero-center">
          <h1 id="heroTitle">
            {birthdayReached ? (
              <>
                Happy Birthday <span className="highlight">Manisha</span> 🎂
              </>
            ) : (
              <>
                Counting down to{" "}
                <span className="highlight">Manisha’s</span> special day 🎂
              </>
            )}
          </h1>

          <p className="hero-subtitle">
            Today isn’t just another day — it’s a celebration of you, your
            kindness, your smile, and the joy you bring into every moment 💖
          </p>

          {birthdayReached && (
            <>
              <div className="hero-divider">
                🎉 It’s Your Birthday, Manisha! 🎉
              </div>

              <div className="hero-surprise">
                💝 A little surprise, made with love — just for you 💝
              </div>

              <p className="hero-hint">
                Take a deep breath… something beautiful is about to unfold ✨
              </p>
            </>
          )}

          <Countdown
            onBirthdayReached={handleBirthdayReached}
            birthdayReached={birthdayReached}
          />

          <button
            id="surpriseBtn"
            className="celebrate-btn"
            disabled={!birthdayReached}
            onClick={() => goToPage(2)}
          >
            🎀 Begin the Celebration
          </button>
        </section>
      </div>

      {/* PAGE 2 — CELEBRATION */}
      <div
        ref={page2Ref}
        className={`page ${currentPage === 2 ? "active" : ""}`}
        style={{ visibility: currentPage === 2 ? "visible" : "hidden" }}
      >
        <CelebrationPage
          onComplete={() => goToPage(3)}
          musicPlayerRef={musicPlayerRef}
        />
      </div>

      {/* PAGE 3 — MESSAGE */}
      <div
  ref={page3Ref}
  className={`page ${currentPage === 3 ? "active" : ""}`}
  style={{ visibility: currentPage === 3 ? "visible" : "hidden" }}
>
  {/* Back Button */}
  <button className="back-btn" onClick={() => goToPage(2)}>
    ← Back
  </button>

  {/* Centered Message + Action */}
  <div className="message-page-wrapper">
    <MessageCard isActive={currentPage === 3} />

    <div className="message-action">
      <button
        className="page-nav-btn"
        onClick={() => goToPage(4)}
      >
        📸 View Our Memories
      </button>
    </div>
  </div>
</div>

      {/* PAGE 4 — GALLERY */}
      <div
        ref={page4Ref}
        className={`page ${currentPage === 4 ? "active" : ""}`}
        style={{ visibility: currentPage === 4 ? "visible" : "hidden" }}
      >
        <button className="back-btn" onClick={() => goToPage(3)}>
          ← Back
        </button>
        <Gallery isActive={currentPage === 4} />

        <section className="final">
          <h2 className="final-message">
            💖 Forever yours — Adharsh 💖
          </h2>
          <p className="final-subtitle">
            This moment, this memory, this smile — always.
          </p>
        </section>
      </div>

      {showEffects && <Effects />}
    </div>
  );
}

export default App;
