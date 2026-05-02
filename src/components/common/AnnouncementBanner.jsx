import { useState } from 'react';

const AnnouncementBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  const announcements = [
    { icon: '📅', text: 'Upcoming Medical Camp - May 15, 2026 at Community Center' },
    { icon: '🎓', text: 'Education Workshop - May 20, 2026 | Register Now!' },
    { icon: '🤝', text: 'Volunteer Drive - Join us in making a difference!' },
    { icon: '🍽️', text: 'Food Distribution Event - May 25, 2026 at City Square' }
  ];

  const announcementText = announcements.map(a => `${a.icon} ${a.text}`).join('  •  ');

  if (!isVisible) return null;

  return (
    <div className="relative bg-gradient-to-r from-primary-700 via-accent-600 to-accent-700 text-white shadow-md overflow-hidden border-b border-primary-800">
      <div className="py-3.5">
        <div className="flex items-center">
          <div className="flex-1 overflow-hidden relative">
            <div className="animate-scroll-left whitespace-nowrap inline-block">
              <span className="text-sm md:text-base font-bold tracking-wide drop-shadow-sm">
                {announcementText}  •  {announcementText}
              </span>
            </div>
          </div>
          
          <button
            onClick={() => setIsVisible(false)}
            className="absolute right-4 text-white hover:text-white transition-colors p-2 hover:bg-white/20 rounded-lg z-10 bg-black/20 backdrop-blur-sm"
            aria-label="Close announcement"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer pointer-events-none"></div>
    </div>
  );
};

export default AnnouncementBanner;
