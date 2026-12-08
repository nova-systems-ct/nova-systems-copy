import {useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight,ArrowUpRight,ChevronDown,Menu,X} from 'lucide-react';
import {mark, metal} from './novaArtwork';
import './NovaResponsive.css';
import './HeroReference.css';

export function NovaHomeNavigation() {
  const [open,setOpen]=useState(false);
  return (
    <nav className="nova-reference-nav" aria-label="Main navigation">
      <Link to="/" className="nova-reference-brand" aria-label="Nova Systems home">
        <span className="nova-wordmark"><img src={mark} alt=""/>NOVA SYSTEMS</span>
      </Link>
      <button className="nova-reference-menu" type="button" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>
        {open?<X size={24}/>:<Menu size={24}/>}
      </button>
      <div className={'nova-reference-nav-links'+(open?' is-open':'')}>
        <Link to="/services" onClick={()=>setOpen(false)}>Services</Link>
        <a href="/#workflow" onClick={()=>setOpen(false)}>How it works</a>
        <details>
          <summary>Industries <ChevronDown size={13}/></summary>
          <div className="nova-industry-menu">
            <a href="/#industries" onClick={()=>setOpen(false)}>Home services</a>
            <a href="/#industries" onClick={()=>setOpen(false)}>Auto repair</a>
            <a href="/#industries" onClick={()=>setOpen(false)}>Professional services</a>
          </div>
        </details>
        <Link to="/insights" onClick={()=>setOpen(false)}>Journal</Link>
        <Link to="/login" className="nova-reference-mobile-signin">Sign in <ArrowUpRight size={13}/></Link>
      </div>
      <div className="nova-reference-nav-actions">
        <Link to="/login">Sign in <ArrowUpRight size={13}/></Link>
        <a className="nova-reference-outline" href="/service-request">Request a service <span><ArrowRight size={18}/></span></a>
      </div>
    </nav>
  );
}

export default function HeroSection() {
  return (
    <>
      <section className="nova-cover" aria-labelledby="nova-heading">
        <div className="nova-cover-copy">
          <p className="nova-cover-kicker">TECHNOLOGY. PEOPLE. SYSTEMS.</p>
          <h1 id="nova-heading">You do the job.<br/>We run everything else.</h1>
          <div className="nova-cover-actions">
            <Link to="/welcome" className="nova-audit">Request a free leak audit →</Link>
            <Link to="/services">Explore the services ↗</Link>
          </div>
        </div>
        <img className="nova-metal" src={metal} alt="" fetchPriority="high"/>
      </section>
      <section className="nova-reference-pillars" aria-label="Nova services">
        {[
          ['Intelligence','The Nova Audit','Evidence before recommendations.','#services'],
          ['Execution','Agents & Revive','Intake, booking and follow-up that get done.','#workflow'],
          ['Opportunity','Nova Demand','A measurable path to new opportunities.','#pilot'],
        ].map(([label,title,description,link])=>(
          <a href={link} key={title}>
            <p className="nova-reference-eyebrow">{label}</p>
            <h2>{title}<ArrowRight size={25}/></h2>
            <p>{description}</p>
          </a>
        ))}
      </section>
    </>
  );
}
