

require('@nomiclabs/hardhat-waffle');

module.exports = {
  solidity: '0.8.0',
  networks: {
    sepolia: {
      url: 'https://eth-sepolia.g.alchemy.com/v2/o7U2fW5H3mlCPlc8EWSKh',
      accounts: ['f397acc493625c947f4b1d8e652645cf6302b13db7ceb10cb833592c4b6b420e'],
    },
  },
};