import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { PracticePage } from "./pages/PracticePage";
import { ReviewPage } from "./pages/ReviewPage";

function NavBar() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="font-bold text-gray-800 hover:text-blue-600">
          CAP English Practice
        </Link>
        <div className="flex gap-4 text-sm">
          <Link
            to="/"
            className="text-gray-600 hover:text-blue-600"
          >
            Home
          </Link>
          <Link
            to="/review"
            className="text-gray-600 hover:text-blue-600"
          >
            Review
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <NavBar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/practice/:year" element={<PracticePage />} />
          <Route path="/practice/:year/:setId" element={<PracticePage />} />
          <Route path="/review" element={<ReviewPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
