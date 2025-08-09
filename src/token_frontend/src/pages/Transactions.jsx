import React, { useContext, useEffect, useState } from 'react';
import { token_backend } from '../token_backend';
import { AuthClient } from '@dfinity/auth-client';
import { TokenContext } from '../contexts/TokenContext';

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  // const [principal, setPrincipal] = useState(null);
  const {selectedToken, principal} = useContext(TokenContext);
  const symbol = selectedToken?.symbol; 

  // Step 1: Get the logged-in principal
  // useEffect(() => {
  //   const getPrincipal = async () => {
  //     const client = await AuthClient.create();
  //     if (await client.isAuthenticated()) {
  //       setPrincipal(client.getIdentity().getPrincipal());
  //     }
  //   };
  //   getPrincipal();
  // }, []);

  // Step 2: Fetch transactions after principal is ready
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const result = await token_backend.get_transactions(symbol, principal);
        setTransactions(result);
      } catch (err) {
        console.error("Error fetching transactions:", err);
      }
    };

    if (symbol && principal) {
      fetchTransactions();
    }
  }, [symbol, principal]);

  return (
    <div className="p-6 bg-[#032B43] min-h-screen text-[#EFFFC8]">
      <h1 className="text-3xl font-bold mb-6 text-[#85CB33]">
        Transaction History - {symbol}
      </h1>

      <div className="backdrop-blur-sm bg-[#A5CBC3]/10 rounded-xl border border-[#A5CBC3]/30 p-4 shadow-2xl">
        {transactions.length === 0 ? (
          <p className="text-center text-[#EFFFC8]">
            {principal ? "No transactions found." : "Connecting wallet..."}
          </p>
        ) : (
          <table className="w-full text-left table-auto">
            <thead className="text-[#EFFFC8] border-b border-[#85CB33]/50">
              <tr>
                <th className="py-2">From</th>
                <th>To</th>
                <th>Amount</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx, index) => (
                <tr
                  key={index}
                  className="border-b border-[#136F63]/20 hover:bg-[#136F63]/10 transition"
                >
                  <td className="py-2">{tx.from ? tx.from.toString() : "Mint"}</td>
                  <td>{tx.to.toString()}</td>
                  <td>{Number(tx.amount)}</td>
                  <td>
                    {new Date(Number(tx.timestamp) / 1_000_000).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Transactions;
