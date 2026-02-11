import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import * as dotenv from "dotenv";

dotenv.config();

const { PRIVATE_KEY } = process.env;

const config: HardhatUserConfig = {
  solidity: {
    version: "0.8.30",
    settings: {
      optimizer: {
        enabled: false,
        runs: 200,
      },
    },
  },

  networks: {
    celo: {
      url: "https://forno.celo-sepolia.celo-testnet.org",
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
    },
  },

  etherscan: {
    apiKey: "empty",

    customChains: [
      {
        network: "celo",
        chainId: 11142220,
        urls: {
          apiURL: "https://explorer.celo-sepolia.org/api",
          browserURL: "https://explorer.celo-sepolia.org",
        },
      },
    ],
  },
};

export default config;
