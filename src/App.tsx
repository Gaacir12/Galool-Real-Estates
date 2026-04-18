import { ThemeProvider } from "next-themes";
import './index.css'
import { BrowserRouter, Routes, Route } from "react-router";

import { HomePage } from "./pages/HomePage";
import { RentPage } from "./pages/RentPage";
import { BuyPage } from "./pages/BuyPage";
import { AboutPage } from "./pages/AboutPage";
import { Navbar } from "./components/ui/Navbar";
import { Footer } from "./components/ui/Footer";

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <BrowserRouter>
        <div className="min-h-screen bg-background">
          <Navbar/>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/rent" element={<RentPage />} />
            <Route path="/buy" element={<BuyPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
          <Footer/>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
