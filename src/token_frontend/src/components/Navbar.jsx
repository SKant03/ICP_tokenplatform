import { Link } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { TokenContext } from "../contexts/TokenContext";
import Wallet from "./Wallet";
import { token_backend } from "../token_backend";

function Navbar() {
  const { tokens, selectedToken, setSelectedToken, principal } =
    useContext(TokenContext);

  const [balance, setBalance] = useState(0)

  const fetchBalance = async () => {
        if (principal && selectedToken) {
          try {
            const result = await token_backend.balance_of(
              selectedToken.symbol,
              principal
            );
            console.log("balance="+selectedToken.symbol + result);
            setBalance(Number(result ||0));
          } catch (err) {
            console.error("Error fetching balance:", err);
          }
        }
      }

    useEffect(() => {
    fetchBalance();
  }, [principal, selectedToken]);

  return (
    <nav className="bg-[#032B43]/80 backdrop-blur-md border-b border-[#136F63]/30 text-[#EFFFC8] p-4 flex items-center justify-between shadow-lg">
      <div className="flex gap-6">
        <Link to="/" className="hover:text-[#85CB33]">Home</Link>
        <Link to="/create" className="hover:text-[#85CB33]">Create Token</Link>
        <Link to="/tokens" className="hover:text-[#85CB33]">View Tokens</Link>
        <Link to="/transfer" className="hover:text-[#85CB33]">Transfer</Link>
        <Link to="/transactions" className="hover:text-[#85CB33]">Transactions</Link>
      </div>

      {/* Token Selector + Balance */}
      <div className="flex items-center gap-4">
        <select
          className="bg-[#A5CBC3]/20 text-[#EFFFC8] px-3 py-1 rounded-lg border border-[#136F63]/40"
          value={selectedToken?.symbol || ""}
          onChange={(e) => {
            const token = tokens.find(t => t.symbol === e.target.value);
            setSelectedToken(token);
            fetchBalance();
          }}
        >
          {tokens.map((t) => (
            <option key={t.symbol} value={t.symbol}>
              {t.name}
            </option>
          ))}
        </select>

        <span className="text-[#85CB33] font-bold">
          {balance} {selectedToken?.symbol}
        </span>

        <Wallet />
      </div>
    </nav>
  );
}

export default Navbar;
