import { BrowserRouter, Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProtectedRoute from "./components/ProtectedRoute";
import Notes from "./pages/Notes";
import { Toaster } from "sonner";

import "./App.css";

function App({ clerkEnabled }) {
  return (
    <BrowserRouter>

    <Toaster
    position="top-right"
    richColors
    closeButton
    duration={3000}
    />

      <Navbar clerkEnabled={clerkEnabled} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/notes" element={
          <ProtectedRoute clerkEnabled={clerkEnabled}>
              <Notes />
          </ProtectedRoute>
        

          } />
      </Routes>
    </BrowserRouter>

  );
}

export default App;
