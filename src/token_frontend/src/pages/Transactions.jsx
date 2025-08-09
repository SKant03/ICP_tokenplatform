import React, { useContext, useEffect, useState } from 'react';
import { token_backend } from '../token_backend';
import { TokenContext } from '../contexts/TokenContext';

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10; // number of rows per page

  const { selectedToken, principal } = useContext(TokenContext);
  const symbol = selectedToken?.symbol;

  // Fetch transactions when symbol or principal changes
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const result = await token_backend.get_transactions(symbol, principal);
        setTransactions(result);
        setCurrentPage(1); // reset page on data change
      } catch (err) {
        console.error("Error fetching transactions:", err);
      }
    };

    if (symbol && principal) {
      fetchTransactions();
    }
  }, [symbol, principal]);

  // Pagination logic
  const totalPages = Math.ceil(transactions.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedTransactions = transactions.slice(startIndex, startIndex + pageSize);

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
          <>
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
                {paginatedTransactions.map((tx, index) => (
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

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-4">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-lg bg-[#136F63]/40 border border-[#85CB33]/50 text-[#EFFFC8] hover:bg-[#136F63]/60 disabled:opacity-40"
                >
                  Prev
                </button>
                <span className="text-[#EFFFC8]">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded-lg bg-[#136F63]/40 border border-[#85CB33]/50 text-[#EFFFC8] hover:bg-[#136F63]/60 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Transactions;
