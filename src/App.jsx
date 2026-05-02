import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import AnnouncementBanner from "./components/common/AnnouncementBanner";

function App() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <AnnouncementBanner />
      <AppRoutes />
      <Footer />
    </div>
  );
}

export default App;