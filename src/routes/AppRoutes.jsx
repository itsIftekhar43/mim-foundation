import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import UpcomingEvents from "../pages/UpcomingEvents";
import PreviousEvents from "../pages/PreviousEvents";
import Activities from "../pages/Activities";
import Partners from "../pages/Partners";
import Login from "../pages/admin/Login";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/events/upcoming" element={<UpcomingEvents />} />
      <Route path="/events/previous" element={<PreviousEvents />} />
      <Route path="/activities" element={<Activities />} />
      <Route path="/partners" element={<Partners />} />
      <Route path="/admin/login" element={<Login />} />
    </Routes>
  );
};

export default AppRoutes;