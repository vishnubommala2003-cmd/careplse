import React from 'react';
import Card from '../../../../components/Shared/Card/Card';
import { Award, Briefcase, Stethoscope } from 'lucide-react';
import './NurseCard.css';

export function NurseCard({ nurse, showFullDescription = false }) {
  return (
    <Card className="nurse-card" hoverable>
      <div className="nurse-image-wrapper">
        <img
          src={nurse.photo}
          alt={`Nurse ${nurse.name}`}
          className="nurse-image"
          loading="lazy"
        />
        <div className="nurse-specialty-badge">
          <Stethoscope size={13} />
          <span>{nurse.specialization}</span>
        </div>
      </div>

      <div className="nurse-info">
        <h3 className="nurse-name">{nurse.name}</h3>
        
        <div className="nurse-meta-row">
          <div className="nurse-meta-item">
            <Award size={15} className="meta-icon" />
            <span>{nurse.qualification}</span>
          </div>
          <div className="nurse-meta-item">
            <Briefcase size={15} className="meta-icon" />
            <span>{nurse.experience}</span>
          </div>
        </div>

        {nurse.description && (
          <p className={`nurse-description ${showFullDescription ? 'desc-full' : 'desc-clamped'}`}>
            {nurse.description}
          </p>
        )}
      </div>
    </Card>
  );
}

export default NurseCard;
