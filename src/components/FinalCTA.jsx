import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ctaData, siteConfig } from '../data/siteData';
import useScrollAnimation from '../hooks/useScrollAnimation';
import '../styles/FinalCTA.css';

const FinalCTA = () => {
  const [ref, visible] = useScrollAnimation({ threshold: 0.2 });

  return (
    <section className="fcta-section" id="contact">
      <div className="container">
        <div ref={ref} className={`fcta-card anim-scale ${visible ? 'anim-visible' : ''}`}>

          <h2 className="fcta-title">{ctaData.headline}</h2>
          <p className="fcta-desc">{ctaData.desc}</p>

          <a
            href={siteConfig.whatsapp}
            className="fcta-enrol-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            {ctaData.ctaPrimary}
            <ArrowRight size={18} />
          </a>

        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
