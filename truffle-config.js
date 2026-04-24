const path = require("path");
require('dotenv').config();
const HDWalletProvider = require("@truffle/hdwallet-provider");

const privateKey = process.env.PRIVATE_KEY;
const urlInfura = process.env.URL_INFURA;

module.exports = {
  // See <http://truffleframework.com/docs/advanced/configuration>
  // to customize your Truffle configuration!
  contracts_build_directory: path.join(__dirname, "client/src/contracts"),
  networks: {
    develop: {
      port: 8545
    },
    sepolia:{
      provider: () => new HDWalletProvider({
        privateKeys: [privateKey],
        providerOrUrl: urlInfura,
        pollingInterval: 15000
      }),
      network_id: '11155111',
      networkCheckTimeout: 999999,
      skipDryRun: true
    }
  },
  compilers: {
    solc:{
      version: "^0.8.0"
    }
  }
};
