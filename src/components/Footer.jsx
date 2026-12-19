import Brand from "./Brand";
const links=[{href:"https://github.com/Nstrange18",label:"GitHub"},{href:"https://www.linkedin.com/in/allen-nwuba-96941230b/",label:"LinkedIn"}];

export default function Footer(){
  return <footer className="site-footer"><div className="section-shell">
    <div className="footer-main"><div><a href="#home" aria-label="Strange Codes home"><Brand /></a><p className="footer-tagline">Building digital products.</p><p className="footer-identity">The personal freelance brand of Allen Nwuba.</p></div><nav aria-label="Footer navigation"><a href="#services">Services</a><a href="#projects">Work</a><a href="#pricing">Pricing</a><a href="#process">How we work</a><a href="#about">About</a><a href="#experience">Experience</a><a href="#faq">FAQ</a><a href="#contact">Contact</a><a href="/Nwuba_Allen_Full_Stack_Developer_CV.pdf" download>Download CV</a></nav></div>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} Strange Codes · Allen Nwuba</p><div>{links.map(link=><a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>)}<a href="#home">Back to top</a></div></div>
  </div></footer>;
}
