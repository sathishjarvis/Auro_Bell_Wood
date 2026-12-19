import React,{useState,useRef} from 'react'
const photos=[0,1,3,8,6,2,4,5,7,9,11,12,10,13,14,15,16]
const captions=['Garden entrance','Painted glass doorway','Living room','Sleeping area','Kitchen','Patterned rugs','Window desk','Lounge','Kitchen counter','View towards the garden','Front veranda','Covered porch','Veranda at night','Living room','Open hall','Built-in shelves','Kitchen']
const slides=[0,10,2,3]
function Buttons({move,children}){
 const button=d=><button className="round" aria-label={d===1?'Next photograph':'Previous photograph'} onClick={()=>move(d)}>
 <svg viewBox="0 0 24 24"><path d={d===1?'M9 5l7 7-7 7':'M15 5l-7 7 7 7'}/></svg></button>
 return <>{button(-1)}{children}{button(1)}</>
}
export default function App(){
 const [slide,setSlide]=useState(0)
 const [photo,setPhoto]=useState(0)
 const [[start,end],setBounds]=useState([0,17])
 const dialog=useRef(null)
 const touch=useRef(null)
 function show(a,b,i=a){
   setBounds([a,b])
   setPhoto(i)
   dialog.current.showModal()
 }
 const change=d=>setSlide(i=>(i+d+slides.length)%slides.length)
 const move=d=>setPhoto(i=>start+(i-start+d+end-start)%(end-start))
 function swipe(fn){
   return {
    onTouchStart:e=>{touch.current=e.touches[0]},
    onTouchEnd:e=>{
      const t=e.changedTouches[0],dx=touch.current.clientX-t.clientX
      if(Math.abs(dx)>Math.max(50,Math.abs(touch.current.clientY-t.clientY)))fn(Math.sign(dx))
    }
   }
 }
 return <>

<div className="hero" id="top" {...swipe(change)}>
<img src={photos[slides[slide]]+".webp"} alt={captions[slides[slide]]} fetchPriority="high"/>
<header>
<a className="brand" href="#top">
<svg viewBox="0 0 60 60">
<path d="M3 39Q16 35 30 39T57 39M10 45Q20 42 30 45T50 45M20 51Q30 49 40 51M16 35a14 14 0 0 1 28 0M30 4v12M18 7l5 11M8 15l9 8M2 27l11 3M42 7l-5 11M52 15l-9 8M58 27l-11 3"/>
</svg>
<div>Auro Bell Wood<span>RETREATS</span>
</div>
</a>
<nav>
<a href="#homes">Our homes</a>
<a href="#gallery">Gallery</a>
<a href="#location">Location</a>
<a href="#contact">Contact</a>
</nav>
<a className="pill" href="tel:+919940447308">
<svg viewBox="0 0 24 24">
<path d="M3 3h5l2 5-3 2q2 5 7 7l2-3 5 2v5Q4 22 3 3Z"/>
</svg>Call us</a>
</header>
<div className="intro">
<small>
<svg viewBox="0 0 24 24">
<path d="M12 22S4 14 4 10a8 8 0 1 1 16 0q0 4-8 12Z"/>
<circle cx="12" cy="10" r="3"/>
</svg>Auroville, India</small>
<h1>Auro Bell Wood<br/>
<i>Retreats</i>
</h1>
<p>Two quiet homestays among the trees in Auroville, just 1 km from Matrimandir.</p>
<a className="pill" href="#homes">Explore our homes</a>
</div>
<div className="controls">
<div className="dots">{slides.map((id,i)=><b key={id} className={slide===i?'on':''}/>)}</div>
<Buttons move={change}/></div></div>
<main>
<section id="homes">
<div className="row">
<h2>Our two <i>homes</i>
</h2>
<p>Start the day in the shade of the garden or take your tea out to the veranda. Both homes offer a quiet base for exploring Auroville at your own pace.</p>
</div>
<div className="homes">
<article>
<button className="photo garden" onClick={()=>show(0,10)}>
<img src="0.webp" alt="Garden House entrance"/>
</button>
<h3>Garden House</h3>
<p>Branches shade the front steps. A painted glass doorway opens onto a living room with patterned rugs and a writing table by the window.</p>
<button className="link" onClick={()=>show(0,10)}>View 10 photos</button>
</article>
<article>
<button className="photo" onClick={()=>show(10,17)}>
<img src="11.webp" alt="Veranda House in the afternoon"/>
</button>
<h3>Veranda House</h3>
<p>A wide, covered veranda looks out onto the trees. Inside, tall windows bring light into the open living space beside the kitchen.</p>
<button className="link" onClick={()=>show(10,17)}>View 7 photos</button>
</article>
</div>
</section>
<section id="gallery">
<div className="row">
<h2>Photo <i>gallery</i>
</h2>
<button className="link" onClick={()=>show(0,17)}>View all 17 photos</button>
</div>
<div className="grid">
<button className="photo" onClick={()=>show(0,17,2)}>
<img loading="lazy" src="3.webp" alt="Garden House living room with patterned rugs"/>
</button>
<button className="photo" onClick={()=>show(0,17,1)}>
<img loading="lazy" src="1.webp" alt="Painted glass entrance at Garden House"/>
</button>
<button className="photo" onClick={()=>show(0,17,10)}>
<img loading="lazy" src="11.webp" alt="Veranda House in Auroville"/>
</button>
<button className="photo" onClick={()=>show(0,17,3)}>
<img loading="lazy" src="8.webp" alt="Garden House sleeping area"/>
</button>
<button className="photo" onClick={()=>show(0,17,4)}>
<img loading="lazy" src="6.webp" alt="Garden House kitchen"/>
</button>
</div>
</section>
<section id="faq">
<h2>Guest <i>questions</i>
</h2>
<details>
<summary>Where is Auro Bell Wood Retreats?</summary>
<p>Our two homestays are in Auroville, India, about 1 km from Matrimandir, also known as the Auroville Globe. Contact us for directions.</p>
</details>
<details>
<summary>Which home should I choose?</summary>
<p>Choose Garden House for a shaded entrance and a writing desk by the window. Veranda House has a wide covered porch and an open living area.</p>
</details>
<details>
<summary>How can I check prices and available dates?</summary>
<p>Call or WhatsApp +91 99404 47308 with your arrival date, departure date, guest count and preferred home. We’ll confirm availability and rates directly.</p>
</details>
</section>
<section id="location">
  <div>
    <small>Auroville, India</small>
    <h2>Find <i>us</i></h2>
    <p>We’re about 1 km from Matrimandir. Look for Auro BellWood Retreat on Google Maps.</p>
    <a className="pill" href="https://www.google.com/maps/dir/?api=1&destination=12.0021563,79.821296" target="_blank" rel="noopener noreferrer">Get directions</a>
    <a className="link" href="https://maps.app.goo.gl/WZy6XKKPPrxy22xp8" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
  </div>
  <iframe
    title="Auro Bell Wood Retreats location in Auroville"
    src="https://www.google.com/maps?q=12.0021563,79.821296&z=17&output=embed"
    width="100%" height="380" loading="lazy" allowFullScreen
    referrerPolicy="no-referrer-when-downgrade"
  />
</section>
</main>
<footer id="contact">
<h2>Plan your <i>stay</i>
</h2>
<p>We’re about 1 km from Matrimandir, Auroville’s golden globe. Call or message us with your dates and guest count for availability, rates and directions.</p>
<div className="controls">
<a className="pill" href="https://wa.me/919940447308?text=Hello%20Auro%20Bell%20Wood%20Retreats%21%20Could%20you%20share%20availability%20and%20rates%20for%20my%20stay%3F" target="_blank" rel="noopener">Message on WhatsApp</a>
<a className="link" href="tel:+919940447308">+91 99404 47308</a>
</div>
</footer>

<dialog ref={dialog} aria-label="Home photographs" {...swipe(move)} onKeyDown={e=>{
 if(e.key==='ArrowRight')move(1)
 if(e.key==='ArrowLeft')move(-1)
}}>
<button className="round close" aria-label="Close gallery" onClick={()=>dialog.current.close()}>×</button>
<img src={photos[photo]+'.webp'} alt={captions[photo]}/>
<div className="controls"><Buttons move={move}><span aria-live="polite">{photo<10?'Garden House':'Veranda House'} · {photo-start+1} / {end-start}</span></Buttons></div>
</dialog></>
}
