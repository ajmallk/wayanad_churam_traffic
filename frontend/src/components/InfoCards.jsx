import React from 'react';
import './InfoCards.css';

/**
 * InfoCards Component
 * 
 * Three premium glassmorphic info cards in a responsive grid:
 * 1. Route Info — start/end points, distance, bend count
 * 2. Safety Tips — driving advice for the ghat road
 * 3. Best Travel Times — when to travel and congestion patterns
 */

/* Card data */
const CARDS = [
  {
    id: 'route-info',
    title: 'Route Overview',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="5" cy="5" r="2" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="19" cy="19" r="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M7 5H14C16.2091 5 18 6.79086 18 9V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M17 19H10C7.79086 19 6 17.2091 6 15V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    items: [
      { label: 'Start', value: 'Adivaram (Foothills)' },
      { label: 'End', value: 'Lakkidi Viewpoint' },
      { label: 'Distance', value: '~12 km Ghat Road' },
      { label: 'Hairpin Bends', value: '9 Sharp Turns' },
      { label: 'Connects', value: 'Kozhikode ↔ Wayanad' },
    ],
  },
  {
    id: 'safety-tips',
    title: 'Safety Advisory',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L3 7V12C3 17.55 6.84 22.74 12 24C17.16 22.74 21 17.55 21 12V7L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M12 8V13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="12" cy="16" r="1" fill="currentColor"/>
      </svg>
    ),
    items: [
      { label: '⚠️', value: 'Use low gear on descents' },
      { label: '🔊', value: 'Honk at every hairpin bend' },
      { label: '💡', value: 'Keep headlights on in fog' },
      { label: '🐌', value: 'Drive below 30 km/h on bends' },
      { label: '🚫', value: 'Avoid overtaking on curves' },
    ],
  },
  {
    id: 'travel-times',
    title: 'Best Travel Times',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12 7V12L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    items: [
      { label: '🌅', value: 'Early morning: 6–8 AM (best)' },
      { label: '🌙', value: 'Avoid monsoon nights' },
      { label: '📅', value: 'Weekends: expect congestion' },
      { label: '🌧️', value: 'Jun–Sep: heavy rain & fog' },
      { label: '✨', value: 'Oct–Feb: clear, scenic drives' },
    ],
  },
];

const InfoCards = () => {
  return (
    <section className="info-cards" id="info-section">
      <div className="section-container">
        {/* Section Header */}
        <div className="info-cards__header">
          <h2 className="info-cards__section-title">
            Essential Information
          </h2>
          <p className="info-cards__section-desc">
            Everything you need to know before navigating the Thamarassery Churam
          </p>
        </div>

        {/* Cards Grid */}
        <div className="info-cards__grid">
          {CARDS.map((card, index) => (
            <article
              className="info-card glass-card"
              key={card.id}
              id={card.id}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Card Header */}
              <div className="info-card__header">
                <div className="info-card__icon">{card.icon}</div>
                <h3 className="info-card__title">{card.title}</h3>
              </div>

              {/* Card Items */}
              <ul className="info-card__list">
                {card.items.map((item, i) => (
                  <li className="info-card__item" key={i}>
                    <span className="info-card__item-label">{item.label}</span>
                    <span className="info-card__item-value">{item.value}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InfoCards;
