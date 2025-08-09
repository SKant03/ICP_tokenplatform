import { useState, useEffect } from 'react';
import { AuthClient } from '@dfinity/auth-client';
import { Principal } from '@dfinity/principal';


function Wallet() {
  const [wallet, setWallet] = useState(null);

  const connect = async () => {
    const authClient = await AuthClient.create();
    await authClient.login({
      identityProvider: "https://identity.ic0.app/#authorize",
      // identityProvider:"http://rdmx6-jaaaa-aaaaa-aaadq-cai.localhost:4943",
      onSuccess: async () => {
        const identity = authClient.getIdentity();
        const principal = identity.getPrincipal().toText();
        setWallet(principal);
        window.location.reload();
      }
    });
  };

  const logout = async () => {
    const authClient = await AuthClient.create();
    await authClient.logout();
    setWallet(null);
  };

  useEffect(() => {
    AuthClient.create().then((client) => {
      if (client.isAuthenticated()) {
        setWallet(client.getIdentity().getPrincipal().toText());
      }
    });
  }, []);

  return (
    <div className="flex items-center gap-3 text-[#EFFFC8]">
      {wallet ? (
        <>
          <span className="text-sm truncate bg-[#136F63]/20 px-2 py-1 rounded-md backdrop-blur-sm border border-[#85CB33]/30 shadow-[0_0_5px_#85CB33]">
            {wallet}
          </span>
          <button
            onClick={logout}
            className="px-3 py-1 bg-[#CB3349] hover:bg-red-700 text-white rounded shadow-md transition-all duration-200"
          >
            Logout
          </button>
        </>
      ) : (
        <button
          onClick={connect}
          className="px-3 py-1 bg-[#85CB33] hover:bg-[#75b428] text-[#032B43] font-semibold rounded shadow-md transition-all duration-200"
        >
          Connect Wallet
        </button>
      )}
    </div>
  );
}

export default Wallet;