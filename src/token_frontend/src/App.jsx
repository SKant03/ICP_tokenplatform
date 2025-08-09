import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CreateToken from './pages/CreateToken';
import TransferToken from './pages/TransferToken';
import TokenList from './pages/TokenList';
import Transactions from './pages/Transactions';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="bg-[url(./asset/1.jpg)] w-full h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateToken />} />
          <Route path="/transfer" element={<TransferToken />} />
          <Route path="/tokens" element={<TokenList />} />
          <Route path="/transactions" element={<Transactions />} />
        </Routes>
        <p>
        </p>
      </div>
    </Router>
  )
}

export default App;
