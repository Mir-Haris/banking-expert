// frontend/src/components/WalletConnect/WalletConnect.js
import React, { useState, useEffect } from 'react';
import Web3 from 'web3';

const WalletConnect = ({ onConnect }) => {
  const [account, setAccount] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (account && onConnect) {
      onConnect(account);
    }
  }, [account, onConnect]);

  const connectWallet = async () => {
    try {
      if (window.ethereum) {
        const web3 = new Web3(window.ethereum);
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        const accounts = await web3.eth.getAccounts();
        setAccount(accounts[0]);
        setError('');
        window.ethereum.on('accountsChanged', (newAccounts) => setAccount(newAccounts[0] || null));
        window.ethereum.on('chainChanged', () => window.location.reload());
      } else {
        setError('MetaMask not installed. Please install it.');
      }
    } catch (err) {
      setError('Failed to connect. Try again.');
      console.error(err);
    }
  };

  const truncateAddress = (address) => address ? `${address.slice(0, 6)}...${address.slice(-4)}` : '';

  return (
    <div className="flex flex-col items-center gap-2 p-4 bg-gray-800 rounded-lg shadow-md">
      {account ? (
        <div className="text-center">
          <p className="text-white font-medium">Connected: {truncateAddress(account)}</p>
          <button
            onClick={() => setAccount(null)}
            className="mt-2 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Disconnect
          </button>
        </div>
      ) : (
        <div className="text-center">
          <button
            onClick={connectWallet}
            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Connect MetaMask
          </button>
          {error && <p className="mt-1 text-red-500 text-sm">{error}</p>}
        </div>
      )}
    </div>
  );
};

export default WalletConnect;