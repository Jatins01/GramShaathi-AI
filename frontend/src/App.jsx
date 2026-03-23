import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Chat from './pages/Chat';
import About from './pages/About';
import { Home as HomeIcon, MessageSquare, Info } from 'lucide-react';
import clsx from 'clsx';

function Navigation() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: HomeIcon },
    { path: '/chat', label: 'Chat', icon: MessageSquare },
    { path: '/about', label: 'About', icon: Info },
  ];

  return (
    <nav className="fixed bottom-0 w-full bg-white border-t border-gray-200 pb-safe z-50">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={clsx(
                "flex flex-col items-center justify-center w-full h-full transition-colors duration-200",
                isActive ? "text-green-600" : "text-gray-500 hover:text-green-500"
              )}
            >
              <Icon size={24} className={clsx("mb-1", isActive && "fill-green-100")} />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-[100dvh] bg-slate-50 font-sans mx-auto shadow-xl h-full font-inter relative">
        <main className="flex-1 overflow-y-auto pb-16 w-full max-w-md mx-auto shadow-2xl bg-white border-x border-gray-100 relative">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Navigation />
      </div>
    </Router>
  );
}

export default App;
