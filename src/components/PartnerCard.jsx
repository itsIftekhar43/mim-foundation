const PartnerCard = ({ partner }) => {
  return (
    <div className="col-lg-4 col-md-6 mb-4">
      <div 
        className="partner-card"
        style={{
          background: 'white',
          borderRadius: '10px',
          padding: '30px',
          textAlign: 'center',
          boxShadow: '0 3px 15px rgba(0,0,0,0.1)',
          transition: 'all 0.3s ease',
          height: '100%'
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = 'translateY(-5px)';
          e.currentTarget.style.boxShadow = '0 5px 25px rgba(0,0,0,0.15)';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 3px 15px rgba(0,0,0,0.1)';
        }}
      >
        <div 
          className="partner-logo"
          style={{
            width: '100px',
            height: '100px',
            margin: '0 auto 20px',
            borderRadius: '10px',
            overflow: 'hidden',
            background: '#ecf0f1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <img 
            src={partner.logo} 
            alt={partner.name}
            style={{
              maxWidth: '100%',
              maxHeight: '100%',
              objectFit: 'contain'
            }}
          />
        </div>
        <h4>{partner.name}</h4>
        <p className="text-muted" style={{ color: '#7f8c8d' }}>
          {partner.description}
        </p>
        <span 
          className="badge bg-primary"
          style={{
            background: '#3498db',
            color: 'white',
            padding: '0.25rem 0.5rem',
            fontSize: '0.75rem',
            borderRadius: '0.25rem'
          }}
        >
          {partner.type}
        </span>
      </div>
    </div>
  );
};

export default PartnerCard;
