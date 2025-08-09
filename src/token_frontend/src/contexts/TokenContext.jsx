import React, { createContext, useState, useEffect } from "react";
import { AuthClient } from "@dfinity/auth-client";
import { token_backend } from "../token_backend";

export const TokenContext = createContext();

export const TokenProvider = ({ children }) => {
  const [principal, setPrincipal] = useState(null);
  const [tokens, setTokens] = useState([]);
  const [selectedToken, setSelectedToken] = useState(null);
  const [balance, setBalance] = useState(0);

  // Get principal on load
  useEffect(() => {
    const fetchPrincipal = async () => {
      const client = await AuthClient.create();
      if (await client.isAuthenticated()) {
        setPrincipal(client.getIdentity().getPrincipal());
      }
    };
    fetchPrincipal();
  }, []);

  // Fetch token list on load
  useEffect(() => {
    const fetchTokens = async () => {
      try {
        const result = await token_backend.get_token_list();
        const mapped = result.map(([name, symbol, image]) => ({
          name,
          symbol,
          image
        }));
        setTokens(mapped);
        if (mapped.length > 0) {
          setSelectedToken(mapped[0]);
        }
      } catch (err) {
        console.error("Error fetching tokens:", err);
      }
    };
    fetchTokens();
  }, []);

  // Fetch balance whenever token or principal changes
  useEffect(() => {
    const fetchBalance = async () => {
      if (principal && selectedToken) {
        try {
          const result = await token_backend.balance_of(
            selectedToken.symbol,
            principal
          );
          setBalance(result?Number(result): 0);
        } catch (err) {
          console.error("Error fetching balance:", err);
        }
      }
    };
    fetchBalance();
  }, [principal, selectedToken]);

  return (
    <TokenContext.Provider
      value={{
        principal,
        tokens,
        selectedToken,
        setSelectedToken,
        balance
      }}
    >
      {children}
    </TokenContext.Provider>
  );
};
