import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ctaData } from '../data/siteData';
import useScrollAnimation from '../hooks/useScrollAnimation';
import { useLeadForm } from './LeadForm';
import '../styles/FinalCTA.css';

const FinalCTA = () => {
  const [ref, visible] = useScrollAnimation({ threshold: 0.2 });
  const { openLeadForm } = useLeadForm();

  return (
    <section className="fcta-section" id="contact">
      <div className="container">
        <div ref={ref} className={`fcta-card anim-scale ${visible ? 'anim-visible' : ''}`}>

          <h2 className="fcta-title">{ctaData.headline}</h2>
          <p className="fcta-desc">{ctaData.desc}</p>

          <button
            type="button"
            onClick={() => openLeadForm('Final CTA Band')}
            className="fcta-enrol-btn"
          >
            {ctaData.ctaPrimary}
            <ArrowRight size={18} />
          </button>

        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
