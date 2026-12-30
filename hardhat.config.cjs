// Hardhat is used to compile and test the XLock contract.
// Compiles src/XLock.sol + test/contracts/*.sol with the deployment settings.
require('@nomicfoundation/hardhat-ethers')
require('@nomicfoundation/hardhat-chai-matchers')

const path = require('path')
const fs = require('fs')
const { subtask } = require('hardhat/config')
const { TASK_COMPILE_SOLIDITY_GET_SOURCE_PATHS } = require('hardhat/builtin-tasks/task-names')

// The contract and the test mocks only. The mocks live outside paths.sources.
subtask(TASK_COMPILE_SOLIDITY_GET_SOURCE_PATHS).setAction(async (_, hre) => {
  const root = hre.config.paths.root
  const mocks = path.join(root, 'test', 'contracts')
  return [
    path.join(root, 'src', 'XLock.sol'),
    ...fs.readdirSync(mocks).filter((f) => f.endsWith('.sol')).map((f) => path.join(mocks, f)),
  ]
})

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: '0.8.20',
    settings: {
      optimizer: { enabled: true, runs: 200 },
      evmVersion: 'paris',
    },
  },
  paths: {
    sources: './src',
    tests: './test',
    cache: './.hardhat/cache',
    artifacts: './.hardhat/artifacts',
  },
  mocha: { timeout: 120000 },
}
