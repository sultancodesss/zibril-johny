import { motion } from 'framer-motion';
import { MapPin, Calendar, Ticket } from 'lucide-react';
import './Tours.css';

const Tours = () => {
  const tourDates = [
    { id: 1, date: 'Oct 15', city: 'London, UK', venue: 'O2 Arena', status: 'Available' },
    { id: 2, date: 'Oct 18', city: 'Paris, FR', venue: 'Accor Arena', status: 'Selling Fast' },
    { id: 3, date: 'Oct 22', city: 'Berlin, DE', venue: 'Mercedes-Benz Arena', status: 'Sold Out' },
    { id: 4, date: 'Nov 05', city: 'New York, US', venue: 'Madison Square Garden', status: 'Available' },
    { id: 5, date: 'Nov 08', city: 'Los Angeles, US', venue: 'Crypto.com Arena', status: 'Available' },
    { id: 6, date: 'Nov 15', city: 'Tokyo, JP', venue: 'Tokyo Dome', status: 'Available' },
  ];

  return (
    <div className="tours-page pt-section">
      <div className="container">
        <div className="tours-header">
          <motion.h1 
            className="section-title"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            Future Nostalgia <span className="text-gradient">World Tour</span>
          </motion.h1>
          <div className="tour-countdown glass-card">
            <div className="countdown-item">
              <span className="count">45</span>
              <span className="label">Days</span>
            </div>
            <div className="countdown-separator">:</div>
            <div className="countdown-item">
              <span className="count">12</span>
              <span className="label">Hours</span>
            </div>
            <div className="countdown-separator">:</div>
            <div className="countdown-item">
              <span className="count">30</span>
              <span className="label">Mins</span>
            </div>
          </div>
        </div>

        <section className="map-section glass-card">
          <div className="map-placeholder interactive">
            <div className="map-overlay">
              <h3>Interactive Tour Map</h3>
              <p>Explore all locations</p>
            </div>
            <MapPin size={48} className="map-icon" />
          </div>
        </section>

        <section className="tour-dates-section">
          <div className="tour-list glass-card">
            {tourDates.map((tour) => (
              <div key={tour.id} className="tour-item">
                <div className="tour-date">
                  <Calendar size={20} className="tour-icon" />
                  <span>{tour.date}</span>
                </div>
                <div className="tour-location">
                  <h4>{tour.city}</h4>
                  <p><MapPin size={14} className="inline-icon" />{tour.venue}</p>
                </div>
                <div className="tour-action">
                  {tour.status === 'Sold Out' ? (
                    <button className="btn-outline sold-out disabled">Sold Out</button>
                  ) : (
                    <button className="btn-primary interactive">
                      <Ticket size={16} className="inline-icon" /> Get Tickets
                    </button>
                  )}
                  {tour.status === 'Selling Fast' && <span className="status-badge">Selling Fast</span>}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Tours;
