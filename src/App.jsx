import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Homepage from "./Components/Homepage";
import Aboutpage from "./Components/Aboutpage";
import Teamspage from "./Components/Teamspage";
import Blogspage from "./Components/Blogspage";
import Login from "./Components/Login";
import AddBlog from "./Addblog";
import './Components/Register'

import Eventspage from "./Components/Eventspage";      // adjust path if needed
import AddEvent from "./Components/Eventspage/AddEvent"; 

import ProtectedRoute from "./Components/ProtectedRoutes";
import FAQPage from "./Components/Faqspage";

import { AuthProvider } from "./Context/Authcontext";
import { BlogProvider } from "./Context/Blogcontext";
import { EventProvider } from "./Context/EventContext";
import Register from "./Components/Register";
import Termspage from "./Components/Termspage.jsx";
import Privacypage from './Components/Privacypage'

function App() {
  return (
    <AuthProvider>
      <BlogProvider>
        <EventProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Homepage />} />
              <Route path="/about" element={<Aboutpage />} />
              <Route path="/teams" element={<Teamspage />} />
              <Route path="/blogs" element={<Blogspage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/faq" element={<FAQPage/>} /> 
              <Route path="/register" element={<Register/>} />   
              <Route path="/termspage" element={<Termspage/>} /> 
              <Route path="/privacypage" element={<Privacypage/>} />

              
              {/* Blog add */}
              <Route path="/add-blog" element={
                <ProtectedRoute>
                  <AddBlog />
                </ProtectedRoute>
              } />
              
              {/* Events routes */}
              <Route path="/events" element={<Eventspage />} />
              <Route path="/add-event" element={
                <ProtectedRoute>
                  <AddEvent />
                </ProtectedRoute>
              } />
            </Routes>
          </Router>
        </EventProvider>
      </BlogProvider>
    </AuthProvider>
  );
}

export default App;
