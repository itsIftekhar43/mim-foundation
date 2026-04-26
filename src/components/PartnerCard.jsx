const PartnerCard = ({ partner }) => {
  return (
    <div className="col-lg-4 col-md-6 px-3 mb-4">
      <div 
        className="partner-card bg-white rounded-lg p-8 text-center shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 h-full"
      >
        <div className="partner-logo w-24 h-24 mx-auto mb-5 rounded-xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center shadow-inner">
          <img 
            src={partner.logo} 
            alt={partner.name}
            className="w-full h-full object-contain p-2"
          />
        </div>
        <h4 className="text-lg font-bold text-gray-900 mb-3">{partner.name}</h4>
        <p className="text-gray-600 text-sm mb-4 leading-relaxed">
          {partner.description}
        </p>
        <span className="inline-block bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md">
          {partner.type}
        </span>
      </div>
    </div>
  );
};

export default PartnerCard;
