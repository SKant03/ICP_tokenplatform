import { useState,useEffect, useContext } from "react";
import { Principal } from "@dfinity/principal";
import { token_backend } from "../token_backend";
import { AuthClient } from "@dfinity/auth-client";
import { TokenContext } from "../contexts/TokenContext";

function TransferToken() {
  // const [symbol, setSymbol] = useState("");
  const [recienpient, setReciepient] = useState("");
  const [amount, setAmount] = useState(0);
  const [message, setMessage] = useState("");
  const {principal, selectedToken} = useContext(TokenContext)



  const handleTransfer = async () => {
    try {
      const token = selectedToken.symbol;
      const result = await token_backend.transfer(token, Principal.fromText(recienpient),principal, BigInt(amount));
      
      if (result === true) {
        setMessage("✅ Transfer successful!");
        alert("transfer successfully");
        window.location.reload();
      } else {
        setMessage("❌ Transfer failed.");
      }
    } catch (err) {
      console.error(err);
      setMessage("❌ Invalid input or error during transfer.");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-[#03001e] via-[#7303c0] to-[#ec38bc]">
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 w-[90%] max-w-md shadow-lg">
        <h1 className="text-white text-3xl font-bold mb-6 text-center">🔁 Transfer Token</h1>
        
        <div className="flex flex-col gap-4">
          {/* <input
            className="bg-white/10 border border-white/30 rounded-xl px-4 py-2 text-white placeholder-white focus:outline-none"
            type="text"
            placeholder="Token Symbol"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
          /> */}
          <input
            className="bg-white/10 border border-white/30 rounded-xl px-4 py-2 text-white placeholder-white focus:outline-none"
            type="text"
            placeholder="Recipient Principal"
            value={recienpient}
            onChange={(e) => setReciepient(e.target.value)}
          />
          <input
            className="bg-white/10 border border-white/30 rounded-xl px-4 py-2 text-white placeholder-white focus:outline-none"
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <button
            onClick={handleTransfer}
            className="bg-amber-400 hover:bg-amber-300 text-black font-bold py-2 px-6 rounded-xl mt-4 transition-all"
          >
            Transfer
          </button>

          {status && (
            <p className={`text-center mt-4 ${status.includes("✅") ? "text-green-400" : "text-red-400"}`}>
              {status}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default TransferToken;
