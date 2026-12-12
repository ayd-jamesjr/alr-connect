import Link from "next/link";

const features = [
  { icon: "✦", title: "Community & Membership", text: "Find trusted association information, learn how to become a member and stay connected with the Liberian community in Rwamagana." },
  { icon: "▣", title: "Announcements & Updates", text: "Access important notices and verified updates shared through authorized ALR communication channels." },
  { icon: "◷", title: "Events & Programmes", text: "Discover community gatherings, educational activities, cultural programmes and event highlights." },
  { icon: "⌂", title: "Education & Opportunities", text: "Explore learning resources, scholarships, career opportunities and pathways for personal development." },
  { icon: "◎", title: "Culture & Heritage", text: "Celebrate Liberian identity, share stories and preserve the traditions that connect our community." },
  { icon: "▤", title: "Media & Gallery", text: "A growing archive of community stories, interviews, photographs and authorized media coverage." }
];

export default function Home() {
  return (
    <main className="site-shell">
      <div className="topline"><div className="container topline-inner"><span>Association of Liberians in Rwamagana · Rwanda</span><span>Community • Unity • Excellence</span></div></div>
      <header className="nav-wrap">
        <div className="container nav-inner">
          <Link className="brand" href="/" aria-label="ALR Connect home"><span className="brand-mark">ALR</span><span>ALR CONNECT<small>ONE COMMUNITY. ONE VOICE.</small></span></Link>
          <nav className="nav-links" aria-label="Main navigation">
            <Link href="#about">About</Link><Link href="#services">Community</Link><Link href="#updates">Updates</Link><Link href="#contact">Contact</Link>
          </nav>
          <Link className="nav-cta" href="https://www.instagram.com/alrconnect.rw/" target="_blank" rel="noreferrer">Follow ALR Connect ↗</Link>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-inner">
          <div>
            <div className="eyebrow">Together, we build a stronger community</div>
            <h1>One community.<br/>One voice.<br/><span style={{color:"var(--gold)"}}>A greater impact.</span></h1>
            <p>Welcome to ALR Connect, the digital home of the Association of Liberians in Rwamagana. Discover our community, stay informed and be part of the connections that move us forward.</p>
            <div className="hero-actions"><Link className="button-primary" href="#about">Discover ALR <span aria-hidden="true">↗</span></Link><Link className="button-outline" href="#services">Explore the platform</Link></div>
          </div>
          <aside className="hero-card">
            <div className="seal">ALR</div>
            <h3>Building Love, Unity and Excellence</h3>
            <p>A shared home for our people, our stories and our aspirations in Rwanda.</p>
            <div className="flag-line" aria-label="Liberia and Rwanda colors"><span className="flag" style={{background:"#bf2638"}}/><span className="flag" style={{background:"#fff"}}/><span className="flag" style={{background:"#164b9a"}}/><span className="flag" style={{background:"#e7b94f"}}/><span className="flag" style={{background:"#168b59"}}/></div>
          </aside>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <div className="section-heading"><div className="eyebrow">A connected community</div><h2>Everything that brings us closer.</h2><p>ALR Connect is being developed as a trusted place for community information, opportunities, culture and engagement.</p></div>
          <div className="grid-3">{features.map((item) => <article className="feature" key={item.title}><div className="feature-icon">{item.icon}</div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
        </div>
      </section>

      <section className="section about-band" id="about">
        <div className="container about-grid">
          <div><div className="eyebrow">Who we are</div><div className="section-heading"><h2>A community rooted in connection and possibility.</h2><p>The Association of Liberians in Rwamagana brings Liberians together to strengthen relationships, support one another and contribute positively to the wider community in Rwanda.</p></div><p style={{color:"var(--muted)",lineHeight:1.8,fontSize:14}}>This platform will grow with the association and its members. Official notices and organizational information will be published through authorized channels.</p></div>
          <div className="about-panel"><h3>Our shared values</h3><p>Our motto reflects the spirit we seek to uphold in every interaction, programme and community initiative.</p><div className="pillars"><div className="pillar">♥ &nbsp; Love & belonging</div><div className="pillar">✧ &nbsp; Unity & togetherness</div><div className="pillar">↗ &nbsp; Excellence & growth</div><div className="pillar">◎ &nbsp; Service & community</div></div></div>
        </div>
      </section>

      <section className="section" id="updates">
        <div className="container">
          <div className="section-heading"><div className="eyebrow">Stay connected</div><h2>Community updates are coming here.</h2><p>Announcements, event information and community stories will appear here as the platform's publishing tools are completed and authorized content is supplied.</p></div>
          <div className="feature"><div className="eyebrow">Official social channel</div><h3>Follow ALR Connect</h3><p>Keep up with community media and updates on our official Instagram account.</p><p style={{marginTop:18}}><a className="button-primary" href="https://www.instagram.com/alrconnect.rw/" target="_blank" rel="noreferrer">@alrconnect.rw ↗</a></p></div>
        </div>
      </section>

      <section className="callout" id="contact"><div className="container callout-inner"><div><h2>Our community. Our connection.</h2><p>Building Love, Unity and Excellence — together.</p></div><a className="button-primary" href="mailto:ictmediapublicityalr@gmail.com">Contact ALR Connect ↗</a></div></section>

      <footer className="footer">
        <div className="container"><div className="footer-grid">
          <div><div className="brand" style={{color:"white"}}><span className="brand-mark">ALR</span><span>ALR CONNECT<small style={{color:"#aeb9ca"}}>ONE COMMUNITY. ONE VOICE.</small></span></div><p>The digital platform of the Association of Liberians in Rwamagana, Rwanda.</p></div>
          <div><h4>Explore</h4><div className="footer-links"><Link href="#about">About ALR</Link><Link href="#services">Community</Link><Link href="#updates">Updates</Link></div></div>
          <div><h4>Connect</h4><div className="footer-links"><a href="https://www.instagram.com/alrconnect.rw/" target="_blank" rel="noreferrer">Instagram</a><a href="mailto:ictmediapublicityalr@gmail.com">Official ICT contact</a></div></div>
        </div><div className="copyright">© {new Date().getFullYear()} Association of Liberians in Rwamagana. ALR Connect is an official digital initiative. Content is published subject to association authorization.</div></div>
      </footer>
    </main>
  );
}
