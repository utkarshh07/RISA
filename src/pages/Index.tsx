import { useEffect, useRef, useCallback, useState } from "react";
import "../styles/risa.css";

// Image map - all images from public/images/
const IMG = {
  heroBridal1: "/images/hero-bridal-1.jpg",
  heroBridal2: "/images/hero-bridal-2.jpg",
  cocktail: "/images/cocktail-edit.jpg",
  kurta: "/images/kurta-set.jpg",
  jewellery: "/images/jewellery.jpg",
  craft: "/images/craft-embroidery.jpg",
  editorial: "/images/editorial-wide.jpg",
  fabric: "/images/fabric-detail.jpg",
  groom: "/images/groom-edit.jpg",
  couture: "/images/custom-couture.jpg",
};

const WishSvg = () => (
  <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
);

const InstaSvg = () => (
  <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);

const Index = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [heroSrc, setHeroSrc] = useState(IMG.heroBridal1);
  const [activeThumb, setActiveThumb] = useState(0);
  const heroImgRef = useRef<HTMLImageElement>(null);

  const heroSlides = [
    { src: IMG.heroBridal1, thumb: IMG.heroBridal1 },
    { src: IMG.cocktail, thumb: IMG.cocktail },
    { src: IMG.couture, thumb: IMG.couture },
  ];

  const switchHero = useCallback((idx: number) => {
    setActiveThumb(idx);
    if (heroImgRef.current) {
      heroImgRef.current.style.opacity = "0";
      setTimeout(() => {
        setHeroSrc(heroSlides[idx].src);
        if (heroImgRef.current) {
          heroImgRef.current.style.transition = "opacity 0.5s";
          heroImgRef.current.style.opacity = "1";
        }
      }, 240);
    }
  }, []);

  // Scroll reveal
  useEffect(() => {
    const ro = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("v"); ro.unobserve(e.target); } }),
      { threshold: 0.07, rootMargin: "0px 0px -28px 0px" }
    );
    document.querySelectorAll(".rv").forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, []);

  // Sticky header
  useEffect(() => {
    const handler = () => document.getElementById("siteHd")?.classList.toggle("sc", window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const toggleMobile = () => {
    setMobileOpen((v) => !v);
    document.body.style.overflow = mobileOpen ? "" : "hidden";
  };
  const closeMobile = () => {
    setMobileOpen(false);
    document.body.style.overflow = "";
  };

  const [openSubs, setOpenSubs] = useState<Record<string, boolean>>({});
  const toggleSub = (key: string) => setOpenSubs((p) => ({ ...p, [key]: !p[key] }));

  return (
    <div className="risa-page">
      {/* ANNOUNCEMENT */}
      <div className="ann">
        <div className="ann-t">
          {[...Array(2)].map((_, i) => (
            <span key={i}>
              <span className="ann-i">Meher Bridal Collection 2025 <em style={{ color: "#B8833A", fontStyle: "normal" }}> Shop Now</em></span>
              <span className="ann-i">Complimentary Shipping Above ₹15,000</span>
              <span className="ann-i">Book a Private Atelier Consultation</span>
              <span className="ann-i">Handcrafted in Mumbai · Shipped Worldwide</span>
              <span className="ann-i">Made to Order · 100–400 Artisan Hours</span>
            </span>
          ))}
        </div>
      </div>

      {/* HEADER */}
      <header className="site-hd" id="siteHd">
        <div className="nav-top">
          <div className="n-left">
            <a href="#" className="wa">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>
              WhatsApp
            </a>
            <button className="n-btn">
              <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="22" y2="22"/></svg>
              Search
            </button>
          </div>
          <a href="#" className="n-logo">RISA</a>
          <div className="n-right">
            <button className="n-btn">
              <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
              Wishlist
            </button>
            <button className="n-btn">
              <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
              Bag<span className="cbadge">0</span>
            </button>
            <button className={`hbg${mobileOpen ? " o" : ""}`} onClick={toggleMobile} aria-label="Menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
        <nav className="nav-bot">
          {[
            { label: "Women", active: false, mega: (
              <>
                <div className="mc"><h4>New In</h4><ul><li><a href="#" className="ft">New Arrivals</a></li><li><a href="#">Meher Bridal '25</a></li><li><a href="#">Crafts of India</a></li><li><a href="#">Ready to Ship</a></li></ul></div>
                <div className="mc"><h4>Clothing</h4><ul><li><a href="#">Lehenga Sets</a></li><li><a href="#">Kurta Sets</a></li><li><a href="#">Sarees &amp; Blouses</a></li><li><a href="#">Gowns</a></li><li><a href="#">Co-Ord Sets</a></li><li><a href="#">Kaftans</a></li></ul></div>
                <div className="mc"><h4>Crafts</h4><ul><li><a href="#">Gota Patti</a></li><li><a href="#">Zari &amp; Resham</a></li><li><a href="#">Banarasi</a></li><li><a href="#">Mirror Work</a></li><li><a href="#">Kantha</a></li></ul></div>
                <div className="mi"><div className="ib dk" style={{height:190}}><img src={IMG.heroBridal1} alt="" loading="lazy"/></div><p>Meher Bridal '25</p></div>
              </>
            )},
            { label: "Men", active: false, mega: (
              <>
                <div className="mc"><h4>New In</h4><ul><li><a href="#" className="ft">New Arrivals</a></li><li><a href="#">Ready to Ship</a></li><li><a href="#">Modern Classics</a></li></ul></div>
                <div className="mc"><h4>Clothing</h4><ul><li><a href="#">Sherwanis</a></li><li><a href="#">Bandhgalas</a></li><li><a href="#">Kurtas &amp; Shirts</a></li><li><a href="#">Nehru Jackets</a></li><li><a href="#">Bottoms</a></li></ul></div>
                <div className="mi"><div className="ib ch" style={{height:190}}><img src={IMG.groom} alt="" loading="lazy"/></div><p>The Groom Edit</p></div>
              </>
            )},
            { label: "Bridal", active: true, mega: (
              <>
                <div className="mc"><h4>For Bride</h4><ul><li><a href="#" className="ft">Bridal Lehengas</a></li><li><a href="#">Bridal Gowns</a></li><li><a href="#">Mehendi Outfits</a></li><li><a href="#">Cocktail</a></li></ul></div>
                <div className="mc"><h4>For Groom</h4><ul><li><a href="#">Sherwanis</a></li><li><a href="#">Bandhgalas</a></li><li><a href="#">Groom Kurtas</a></li></ul></div>
                <div className="mc"><h4>Services</h4><ul><li><a href="#">Book Appointment</a></li><li><a href="#">Custom Couture</a></li><li><a href="#">Enquire</a></li></ul></div>
                <div className="mi"><div className="ib dk" style={{height:190}}><img src={IMG.heroBridal2} alt="" loading="lazy"/></div><p>Rang Mahal Bridal</p></div>
              </>
            )},
            { label: "Jewellery", active: false, mega: (
              <>
                <div className="mc"><h4>Jewellery</h4><ul><li><a href="#">Necklaces</a></li><li><a href="#">Earrings</a></li><li><a href="#">Maang Tikka</a></li><li><a href="#">Bangles</a></li><li><a href="#">Rings</a></li></ul></div>
                <div className="mi"><div className="ib gd" style={{height:190}}><img src={IMG.jewellery} alt="" loading="lazy"/></div><p>The Jewellery Edit</p></div>
              </>
            )},
          ].map((item, i) => (
            <div className={`ni${item.active ? " act" : ""}`} key={i}>
              <span>{item.label} ▾</span>
              <div className="mega">{item.mega}</div>
            </div>
          ))}
          <div className="ni"><a href="#">Collections</a></div>
          <div className="ni"><a href="#">Craftsmanship</a></div>
          <div className="ni"><a href="#">Our Story</a></div>
          <div className="ni"><a href="#appt" style={{ color: "var(--risa-gold)" }}>Book Appointment</a></div>
        </nav>
      </header>

      {/* MOBILE OVERLAY + DRAWER */}
      <div className={`mn-overlay${mobileOpen ? " sh" : ""}`} onClick={closeMobile} style={{ display: mobileOpen ? "block" : "none" }}></div>
      <nav className={`mob-nav${mobileOpen ? " o" : ""}`} style={{ display: mobileOpen ? "block" : undefined }}>
        {["Women", "Men", "Bridal", "Jewellery"].map((cat) => (
          <div className="mn-row" key={cat}>
            <span onClick={() => toggleSub(cat)}>{cat} <span>{openSubs[cat] ? "−" : "+"}</span></span>
            <div className={`mn-sub${openSubs[cat] ? " o" : ""}`}>
              <a href="#">New Arrivals</a><a href="#">Category 1</a><a href="#">Category 2</a>
            </div>
          </div>
        ))}
        <div className="mn-row"><a href="#">Collections</a></div>
        <div className="mn-row"><a href="#">Craftsmanship</a></div>
        <div className="mn-row"><a href="#">Our Story</a></div>
        <div className="mn-acts">
          <a href="#appt" className="mn-dark" onClick={closeMobile}>Book Appointment</a>
          <a href="#" className="mn-outline">WhatsApp Us</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-l">
          <div className="ib dk" style={{ width: "100%", height: "100%" }}>
            <img ref={heroImgRef} src={heroSrc} alt="RUSTIC CHARM Bridal" loading="eager" />
          </div>
          <div className="hov-l"></div>
          <div className="hc">
            <span className="hey">New Collection · 2025</span>
            <h1 className="hh1">Meher Bridal<br/>Collection</h1>
            <p className="hsub">Where every thread carries a prayer</p>
            <div className="hbtns">
              <a href="#" className="bw">Shop Now</a>
              <a href="#appt" className="bg">Book Consultation</a>
            </div>
          </div>
          <div className="hthumbs">
            {heroSlides.map((s, i) => (
              <div key={i} className={`hth${activeThumb === i ? " act" : ""}`} onClick={() => switchHero(i)}>
                <div className="ib dk"><img src={s.thumb} alt="" loading="lazy" /></div>
              </div>
            ))}
          </div>
          <div className="scroll-ln"></div>
        </div>
        <div className="hero-r">
          <div className="ib dk" style={{ width: "100%", height: "100%" }}>
            <img src={IMG.heroBridal2} alt="RUSTIC CHARM Bridal 2" loading="eager" />
          </div>
          <div className="hov-r"></div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marq">
        <div className="marq-t">
          {[...Array(2)].map((_, i) => (
            <span key={i}>
              <span className="marq-i">Hand Embroidered</span><span className="marq-i">Made to Order</span>
              <span className="marq-i">Shipped Worldwide</span><span className="marq-i">Bridal Couture</span>
              <span className="marq-i">Mumbai Atelier</span><span className="marq-i">Gota Patti &amp; Zari</span>
              <span className="marq-i">Mirror &amp; Pearl Work</span><span className="marq-i">Artisan Crafted</span>
            </span>
          ))}
        </div>
      </div>

      {/* QUICK CATS */}
      <section className="qcats sp rv">
        <div className="qcg">
          {[
            { img: IMG.heroBridal1, label: "Bridal Lehenga" },
            { img: IMG.cocktail, label: "Cocktail Edit" },
            { img: IMG.heroBridal2, label: "Bridal Gowns" },
            { img: IMG.kurta, label: "Kurta Sets" },
            { img: IMG.jewellery, label: "Jewellery", cls: "gd" },
            { img: IMG.couture, label: "Custom Couture", cls: "ch" },
          ].map((c, i) => (
            <div className="qc" key={i}>
              <div className={`ib${c.cls ? ` ${c.cls}` : ""}`}><img src={c.img} alt={c.label} loading="lazy"/></div>
              <span className="qc-lbl">{c.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED COLLECTIONS */}
      <section className="feat sp rv">
        <div className="fhd">
          <div>
            <span className="ey">Curated for You</span>
            <h2 className="st" style={{ textAlign: "left", margin: "6px 0 10px" }}>Our Collections</h2>
            <div className="sr" style={{ margin: "0 0 12px" }}></div>
            <p style={{ fontSize: 12, color: "var(--risa-ltxt)", fontWeight: 300, maxWidth: 360, lineHeight: 1.8 }}>
              Every chapter of your wedding deserves RUSTIC CHARM — from intimate mehendi mornings to grand reception nights.
            </p>
          </div>
          <a href="#" className="bod" style={{ alignSelf: "flex-end", whiteSpace: "nowrap" }}>View All →</a>
        </div>
        <div className="fgrid">
          {[
            { img: IMG.heroBridal1, tag: "New Collection · 2025", name: "Meher Bridal", cta: "Shop Now" },
            { img: IMG.cocktail, tag: "Signature", name: "Rang Mahal", cta: "Explore" },
            { img: IMG.couture, tag: "Contemporary", name: "White Reverie", cta: "Explore" },
            { img: IMG.kurta, tag: "Heritage Edit", name: "Zari Diaries", cta: "Explore" },
            { img: IMG.fabric, tag: "Festive", name: "Mirror & Moon", cta: "Explore" },
          ].map((f, i) => (
            <div className="fcard" key={i}>
              <div className="ib dk"><img src={f.img} alt={f.name} loading="lazy"/></div>
              <div className="flbl">
                <span className="ftag">{f.tag}</span>
                <div className="fname">{f.name}</div>
                <a href="#" className="fcta">{f.cta}</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="arrv sp">
        <div className="sh rv"><span className="ey">Just In</span><h2 className="st">New Arrivals</h2><div className="sr"></div></div>
        <div className="pgrid">
          {[
            { img1: IMG.heroBridal1, img2: IMG.cocktail, badge: "New", badgeCls: "g", name: "Meher Bridal Lehenga", sub: "Raw Silk · Hand Embroidered", price: "₹1,85,000" },
            { img1: IMG.cocktail, img2: IMG.heroBridal2, name: "Zari Silk Bridal Set", sub: "Banarasi Weave · Zari Work", price: "₹2,40,000" },
            { img1: IMG.heroBridal2, img2: IMG.kurta, badge: "Bestseller", name: "White Organza Bridal Gown", sub: "Organza · Pearl Border", price: "₹1,20,000" },
            { img1: IMG.fabric, img2: IMG.couture, name: "Mirror Work Cocktail Lehenga", sub: "Chanderi · Mirror & Sequin", oldPrice: "₹95,000", salePrice: "₹76,000" },
          ].map((p, i) => (
            <div className={`pc rv d${i + 1}`} key={i}>
              <div className="pci">
                {p.badge && <span className={`pbadge${p.badgeCls ? ` ${p.badgeCls}` : ""}`}>{p.badge}</span>}
                <div className="ib"><img className="img-main" src={p.img1} alt="" loading="lazy"/></div>
                <div className="ia"><div className="ib"><img src={p.img2} alt="" loading="lazy"/></div></div>
                <div className="pac">
                  <button className="bbag">Add to Bag</button>
                  <button className="bwish"><WishSvg /></button>
                </div>
              </div>
              <div className="pn">{p.name}</div>
              <div className="ps">{p.sub}</div>
              <div className="pp">
                {p.oldPrice ? <><span className="po">{p.oldPrice}</span><span className="psl">{p.salePrice}</span></> : p.price}
              </div>
            </div>
          ))}
        </div>
        <div className="arvfoot rv"><a href="#" className="bod">View All New Arrivals</a></div>
      </section>

      {/* EDITORIAL STRIP */}
      <div className="edit rv">
        <div className="ib dk" style={{ width: "100%", height: "100%" }}>
          <img src={IMG.editorial} alt="Editorial" loading="lazy"/>
        </div>
        <div className="eov"></div>
        <div className="etxt">
          <span className="ey">The RISA Promise</span>
          <h2>"Woven into Forever — every stitch, a whisper of legacy."</h2>
          <p>Made-to-order · 100–400 artisan hours · Worldwide delivery</p>
          <a href="#" className="bedit">Explore Our Story</a>
        </div>
      </div>

      {/* CRAFT */}
      <section className="csec sp rv">
        <div className="cimg">
          <div className="cia"><div className="ib ch" style={{ height: "100%" }}><img src={IMG.couture} alt="Artisan" loading="lazy"/></div></div>
          <div className="cib"><div className="ib gd" style={{ height: "100%" }}><img src={IMG.craft} alt="Embroidery" loading="lazy"/></div></div>
          <div className="cic"><div className="ib ch" style={{ height: "100%" }}><img src={IMG.jewellery} alt="Fabric" loading="lazy"/></div></div>
        </div>
        <div className="cbdy">
          <span className="ey">The Craft</span>
          <h2>Handmade Details,<br/>Timeless Heritage</h2>
          <div className="sr"></div>
          <p>At RISA, each garment is a collaboration between imagination and legacy. Our master karigars — some from families practising their craft across three generations — bring every design alive with intimacy no machine can replicate.</p>
          <p>We work with raw silk from Varanasi, organza from Dharmavaram, and Banarasi weaves handpicked from the finest looms — because a RUSTIC CHARM bride deserves nothing less than extraordinary.</p>
          <div className="cst">
            <div><div className="stn">35K+</div><div className="stl">Brides Dressed</div></div>
            <div><div className="stn">400h</div><div className="stl">Per Garment</div></div>
            <div><div className="stn">8+</div><div className="stl">Years of Craft</div></div>
          </div>
          <a href="#" className="bdk">Explore Craftsmanship</a>
        </div>
      </section>

      {/* CRAFTS OF INDIA */}
      <section className="coi sp rv">
        <div className="sh"><span className="ey">Heritage Textiles</span><h2 className="st">Crafts of India</h2><div className="sr"></div><p className="sd">Each weave carries centuries of artisanal knowledge, woven into every RISA creation.</p></div>
        <div className="coig">
          {[
            { img: IMG.heroBridal1, label: "Gota Patti" },
            { img: IMG.cocktail, label: "Banarasi" },
            { img: IMG.couture, label: "Zari & Resham" },
            { img: IMG.fabric, label: "Mirror Work" },
            { img: IMG.craft, label: "Kantha" },
          ].map((c, i) => (
            <div className="coit" key={i}>
              <div className="ib dk"><img src={c.img} alt={c.label} loading="lazy"/></div>
              <div className="coilbl"><span>{c.label}</span></div>
            </div>
          ))}
        </div>
      </section>

      {/* BRIDAL EDITORIAL */}
      <section className="bred rv">
        <div className="bri"><div className="ib dk" style={{ height: "100%" }}><img src={IMG.kurta} alt="Bridal" loading="lazy"/></div></div>
        <div className="brc">
          <span className="ey">For The Bride</span>
          <h2>Your Wedding Story Begins Here</h2>
          <p>Every RUSTIC CHARM bridal creation starts with a conversation. We listen — to your vision, your family's traditions, the way you imagine walking into the most important room of your life.</p>
          <p>Visit our Mumbai atelier or connect virtually. Our consultants guide you through every detail, from silhouette to the last embellishment.</p>
          <div className="bbtns">
            <a href="#appt" className="bdk">Book Bridal Appointment</a>
            <a href="#" className="bod">Enquire About Custom Couture</a>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="tsti sp">
        <div className="sh rv"><span className="ey">Her Words, Our Pride</span><h2 className="st">Real Brides, Real Stories</h2><div className="sr"></div></div>
        <div className="tgrid">
          {[
            { q: '"The moment I wore my RUSTIC CHARM lehenga, I stopped looking for words. It was the most beautiful silence I have ever felt."', n: "Priya S.", c: "Delhi · December 2024" },
            { q: '"RUSTIC CHARM doesn\'t just make a lehenga — they hold your dream with both hands and give it form. Every stitch felt personal."', n: "Ananya K.", c: "Mumbai · February 2025" },
            { q: '"I flew from London for my consultation. Worth every hour of the flight. My outfit made my mother cry — and that is everything."', n: "Neha R.", c: "London · November 2023" },
          ].map((t, i) => (
            <div className={`tc rv d${i + 1}`} key={i}>
              <div className="tcs">★★★★★</div>
              <p className="tcq">{t.q}</p>
              <div className="tcl"></div>
              <div className="tcn">{t.n}</div>
              <div className="tcc">{t.c}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PRESS */}
      <div className="press spsm rv">
        <div className="plogos">
          {["Vogue India", "Harper's Bazaar", "Brides Today", "WedMeGood", "Femina", "The Hindu"].map((p) => (
            <span className="plogo" key={p}>{p}</span>
          ))}
        </div>
      </div>

      {/* APPOINTMENT */}
      <section className="appt rv" id="appt">
        <div className="api"><div className="ib dk" style={{ height: "100%" }}><img src={IMG.editorial} alt="Appointment" loading="lazy"/></div></div>
        <div className="apc">
          <span className="ey">Private Consultation</span>
          <h2>Book Your<br/>Atelier Visit</h2>
          <p>Meet our design team in Mumbai or schedule a virtual consultation. Your RISA story starts with a single conversation.</p>
          <div className="aform">
            <div className="arow"><input className="ai" type="text" placeholder="Your Name"/><input className="ai" type="email" placeholder="Email Address"/></div>
            <div className="arow"><input className="ai" type="tel" placeholder="Phone Number"/><input className="ai" type="date"/></div>
            <button className="bgo">Request Appointment</button>
          </div>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="insta sp rv">
        <div className="sh"><span className="ey">Follow The Story</span><h2 className="st">@risabyrinkeshandsanchi</h2><div className="sr"></div></div>
        <div className="igrid">
          {[IMG.heroBridal1, IMG.cocktail, IMG.couture, IMG.kurta, IMG.jewellery, IMG.craft].map((img, i) => (
            <div className="ic" key={i}>
              <div className="ib"><img src={img} alt="" loading="lazy"/></div>
              <div className="iov"><InstaSvg /></div>
            </div>
          ))}
        </div>
        <div className="ifoot">
          <span className="ihndl">35,000+ brides and counting ✦</span>
          <a href="https://instagram.com/risabyrinkeshandsanchi" target="_blank" rel="noopener noreferrer" className="binsta">Follow on Instagram</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="risa-footer">
        <div className="ftb">
          <div className="fsoc"><a href="#">Instagram</a><a href="#">WhatsApp</a><a href="#">Pinterest</a><a href="#">YouTube</a></div>
          <div className="fperks"><span>Free Shipping above ₹15,000</span><span>Made to Order</span><span>Worldwide Delivery</span></div>
        </div>
        <div className="fmain">
          <div className="fbrand">
            <span className="flogo">RISA</span>
            <p className="risa-ftag">Woven Into Forever</p>
            <p className="fabo">Luxury bridal couture from the heart of Mumbai. Each garment a testament to the art of the hand and the memory of a lifetime.</p>
            <div className="fcon"><div>✉ hello@risa.com</div><div>📞 +91 99999 00000</div><div>📍 Bandra West, Mumbai</div></div>
          </div>
          <div><div className="fch">Collections</div><div className="fcl"><a href="#">Bridal Lehenga</a><a href="#">Cocktail Lehenga</a><a href="#">Bridal Gowns</a><a href="#">Kurta Sets</a><a href="#">Jewellery</a><a href="#">Custom Couture</a></div></div>
          <div><div className="fch">Company</div><div className="fcl"><a href="#">Our Story</a><a href="#">Craftsmanship</a><a href="#">Press</a><a href="#">Sustainability</a><a href="#">Careers</a><a href="#">Contact</a></div></div>
          <div><div className="fch">Services</div><div className="fcl"><a href="#">Book Appointment</a><a href="#">Store Locator</a><a href="#">Shipping Info</a><a href="#">Size Guide</a><a href="#">Returns Policy</a><a href="#">Alterations</a></div></div>
          <div className="fnws"><div className="fch">Newsletter</div><p>"Be the first to see new stories before the world does."</p><div className="nrow"><input type="email" placeholder="Your email address"/><button>→</button></div></div>
        </div>
        <div className="fbot">
          <p className="fcp">© 2025 RISA · Mumbai, India · All Rights Reserved</p>
          <div className="flgl"><a href="#">Privacy Policy</a><a href="#">Terms</a><a href="#">Sitemap</a></div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
