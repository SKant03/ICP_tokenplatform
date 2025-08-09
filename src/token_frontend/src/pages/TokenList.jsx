import { useEffect, useState } from "react";
import { token_backend } from "../token_backend";// replace with your actual backend canister

function TokenList() {
  const [tokens, setTokens] = useState([]);

  useEffect(() => {
    async function fetchTokens() {
      try {
        const result = await token_backend.get_token_list();
        setTokens(result);
      } catch (error) {
        console.error("Failed to fetch token list:", error);
      }
    }

    fetchTokens();
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#032B43] py-10 px-6">
      <h1 className="text-center text-4xl font-extrabold text-[#EFFFC8] mb-10">
        🪐 All Minted Tokens
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {tokens.map((token, index) => {
          const [name, symbol, imageUrl] = token;
          return (
            <div
              key={index}
              className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20 shadow-lg p-5 text-white transition transform hover:scale-105 hover:border-[#85CB33]"
            >
              <img
                src={imageUrl}
                alt={name}
                className="w-full h-48 object-cover rounded-xl mb-4 border border-[#A5CBC3]"
              />
              <h2 className="text-2xl font-bold text-[#85CB33]">{name}</h2>
              <p className="text-lg font-semibold text-[#EFFFC8]">Symbol: {symbol}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TokenList;
