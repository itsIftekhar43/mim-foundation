const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-5" style={{
      backgroundColor: '#212529 !important',
      color: 'white',
      padding: '1.5rem 0',
      marginTop: '3rem'
    }}>
      <div className="container mx-auto px-4">
        <div className="row">
          <div className="col-md-6">
            <h5>Foundation Trust</h5>
            <p>Making a difference in communities worldwide.</p>
          </div>
          <div className="col-md-6 text-md-end">
            <h5>Contact Us</h5>
            <p><i className="bi bi-telephone"></i> +1 234 567 8900</p>
            <p><i className="bi bi-envelope"></i> info@foundation.org</p>
          </div>
        </div>
        <hr className="bg-white" style={{borderColor: 'white', opacity: 0.5}} />
        <div className="text-center">
          <p>&copy; 2024 Foundation Trust. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;