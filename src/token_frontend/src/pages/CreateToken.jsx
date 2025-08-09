import { useState,useEffect, useContext } from "react";
import { token_backend } from "../token_backend";
import { AuthClient } from "@dfinity/auth-client";
import { TokenContext } from "../contexts/TokenContext";
function CreateToken (){

    const [amount, setAmount] = useState(0);
    const [balance, setBalance] = useState(0);
    const [name, setName] = useState("");
    const [symbol, setSymbol] = useState("");
    const [imageUrl,  setImageUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const {principal} = useContext(TokenContext);

    // useEffect(() => {
    //     AuthClient.create().then((client) => {
    //       if (client.isAuthenticated()) {
    //         setPrincipal(client.getIdentity().getPrincipal());
    //       }
    //     });
    //   }, []);

    const mint = async () => {
    try {
      setLoading(true);
      const result = await token_backend.create_token(principal,name,symbol,imageUrl, BigInt(amount));
      console.log(result);
      if (result) {
        alert('Tokens minted successfully!'+result);
        window.location.reload();
      } else {
        alert('Minting failed: ');
      }
    } catch (error) {
      alert("Error during minting: " + error);
    } finally {
      setLoading(false);
    }
    };
    return (
    <div className="text-[#EFFFC8] flex justify-center items-center min-h-screen bg-gradient-to-br from-[#032B43] via-[#136F63] to-[#0f0c29] px-4">
      <div className="w-full max-w-md bg-[#A5CBC3]/10 backdrop-blur-xl p-6 rounded-xl border border-[#A5CBC3]/30 shadow-[0_0_25px_#85CB33] transition-all duration-300">
        <h2 className="text-2xl font-bold text-center mb-6 tracking-wide text-[#85CB33] drop-shadow-md">
          Mint Your Token
        </h2>

        <input
          placeholder="Token Name"
          onChange={(e) => setName(e.target.value)}
          value={name}
          className="w-full mb-4 p-2 rounded bg-[#A5CBC3]/10 text-[#EFFFC8] border border-[#A5CBC3]/40 placeholder-[#EFFFC8]/60 focus:outline-none focus:ring-2 focus:ring-[#85CB33] focus:border-[#85CB33]"
        />

        <input
          placeholder="Symbol"
          onChange={(e) => setSymbol(e.target.value)}
          value={symbol}
          className="w-full mb-4 p-2 rounded bg-[#A5CBC3]/10 text-[#EFFFC8] border border-[#A5CBC3]/40 placeholder-[#EFFFC8]/60 focus:outline-none focus:ring-2 focus:ring-[#85CB33] focus:border-[#85CB33]"
        />

        <input
          placeholder="Image URL"
          onChange={(e) => setImageUrl(e.target.value)}
          value={imageUrl}
          className="w-full mb-4 p-2 rounded bg-[#A5CBC3]/10 text-[#EFFFC8] border border-[#A5CBC3]/40 placeholder-[#EFFFC8]/60 focus:outline-none focus:ring-2 focus:ring-[#85CB33] focus:border-[#85CB33]"
        />

        <input
          placeholder="Total Supply"
          type="number"
          onChange={(e) => setAmount(e.target.value)}
          value={amount}
          className="w-full mb-6 p-2 rounded bg-[#A5CBC3]/10 text-[#EFFFC8] border border-[#A5CBC3]/40 placeholder-[#EFFFC8]/60 focus:outline-none focus:ring-2 focus:ring-[#85CB33] focus:border-[#85CB33]"
        />

        <button
          onClick={mint}
          disabled={loading}
          className={`w-full p-2 rounded font-semibold transition duration-300 shadow-md ${
            loading
              ? "bg-[#A5CBC3]/30 cursor-not-allowed text-[#EFFFC8]/70"
              : "bg-gradient-to-r from-[#85CB33] to-[#136F63] hover:from-[#A5CBC3] hover:to-[#85CB33] text-[#032B43]"
          }`}
        >
          {loading ? "Minting..." : "Mint Token"}
        </button>
      </div>
    </div>
  );
}

export default CreateToken;