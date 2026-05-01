import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./app.css";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const sectionRef = useRef(null);

  useEffect(() => {
  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
  trigger: sectionRef.current,
  start: "top top",
  end: "+=2000",
  scrub: true,
  pin: true,
  invalidateOnRefresh: true, 
}
    });

   tl.to(".layer1", {
  y: -120,
  x: -120,
  opacity: 1,
  duration: 1,
});

tl.to(".layer2", {
  y: -90,
  x: -90,
  opacity: 1,
  duration: 1,
}, "<");

tl.to(".layer3", {
  y: -60,
  x: -60,
  opacity: 1,
  duration: 1,
}, "<");

tl.to(".layer4", {
  y: -30,
  x: -30,
  opacity: 1,
  duration: 1,
}, "<");

    tl.to(".text1", {
      opacity: 1,
      y: -50,
      duration: 0.5,
    });

    tl.fromTo(
      ".text2",
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
      },
      "<"
    );
  }, sectionRef);

  return () => ctx.revert();
}, []);

  return (
    <section ref={sectionRef} className="section">
      <div className="container">
        
        {/* TEXT */}
        <div className="left">
          <div className="text text1">
            <h1>Segalanya, Dirancang Ramping
Layar Depan ArmorGlass</h1>
            <p>
              Corning® Gorilla® Glass 7i tahan lebih banyak benturan dan lebih kuat terhadap goresan — tak mudah tergores oleh kunci, koin, atau bahkan pisau.
            </p>
          </div>

          <div className="text text2">
            <h1>Aluminium Aerospace</h1>
            <p>
              Material premium dengan daya tahan tinggi.
            </p>
          </div>
        </div>

       <div className="phone-wrapper">

  {/* background */}
  <img
    src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot/hot-60-pro/sec6/pc/sec6-blue-bg-pc.webp"
    className="bg-layer"
  />

  {/* hp layers */}
  <img
    src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot/hot-60-pro/sec6/pc/sec6-explode-part-4-pc.webp"
    className="phone layer4"
  />

  <img
    src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot/hot-60-pro/sec6/pc/sec6-explode-part-3-pc.webp"
    className="phone layer3"
  />

  <img
    src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot/hot-60-pro/sec6/pc/sec6-explode-part-2-pc.webp"
    className="phone layer2"
  />

  <img
    src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot/hot-60-pro/sec6/pc/sec6-explode-part-1-pc.webp"
    className="phone layer1"
  />

  {/* frame */}
  <img
    src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot/hot-60-pro/sec6/pc/sec6-shadow-mask-pc.webp"
    className="frame"
  />

</div>
      </div>
    </section>
  );
}