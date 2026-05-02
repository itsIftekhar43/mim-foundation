const PartnerCard = ({ partner }) => {
  return (
    <div className="col-lg-4 col-md-6 px-3 mb-6">
      <div className="modern-card group bg-gradient-to-br from-green-100 via-blue-50 to-purple-100 rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl transition-all duration-300 h-full border-2 border-green-300 hover:border-purple-400">
        <div className="relative w-20 h-20 mx-auto mb-6">
          <div className="absolute inset-0 bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 rounded-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg"></div>
          <div className="relative w-full h-full rounded-2xl overflow-hidden bg-white shadow-md">
            <img 
              src={partner.logo} 
              alt={partner.name}
              className="w-full h-full object-contain p-3"
            />
          </div>
        </div>
        <h4 className="text-xl font-bold text-purple-900 mb-3 group-hover:text-green-600 transition-colors duration-200">
          {partner.name}
        </h4>
        <p className="text-purple-800 text-sm mb-5 leading-relaxed line-clamp-3">
          {partner.description}
        </p>
        <span className="inline-block px-4 py-2 bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 text-white rounded-full text-xs font-bold shadow-lg group-hover:from-green-600 group-hover:via-blue-600 group-hover:to-purple-600 transition-all duration-200 border-2 border-white/50">
          {partner.type}
        </span>
      </div>
    </div>
  );
};
export default PartnerCard;
