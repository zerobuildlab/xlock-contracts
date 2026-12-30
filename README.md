# XLock Contracts

Smart contract of **XLock**, a token locking and burning app on X Layer (chain ID 196, gas token OKB). A wallet locks ERC-20 tokens until a date it chooses. It can move that date later, withdraw after it, or burn the locked tokens.

Built by ZeroBuild Lab. Independent project, not affiliated with OKX or X Layer.

## The product

| | |
| --- | --- |
| Website | <https://xlock.finance> |
| Full project (web app and notifier) | <https://github.com/XLockLayer/XLockLayer-finance> |
| X | <https://x.com/XLockLayer> |
| Telegram alerts | <https://t.me/XLockLayer> |

## Contract

| Item | Value |
| --- | --- |
| Source | [`src/XLock.sol`](src/XLock.sol), a single file with the OpenZeppelin Contracts 5.0.2 parts included |
| Chain | X Layer, chain ID 196, gas token OKB |
| Address | `0x86c888762623c3BC26441f8C8Eb943C56A5DDe33` |
| Compiler | solc 0.8.20, EVM `paris`, optimizer on, 200 runs |
| Sourcify | <https://repo.sourcify.dev/196/0x86c888762623c3BC26441f8C8Eb943C56A5DDe33> |

Do not edit `src/XLock.sol`, not even comments or line endings: it is the source of the deployed contract, and any change alters the metadata that Sourcify matches against.

## Test

```sh
npm install
npm test
```

The tests run on Hardhat's local chain. On a first run Hardhat downloads the 0.8.20 compiler.

- `test/XLock.test.cjs`: deployment, lock, unlock, extend, burn, fees, fee-on-transfer tokens, reentrancy, views.
- `test/contracts/Mocks.sol`: test tokens and attacker contracts. They are never deployed anywhere.

How the whole system fits together: <https://github.com/XLockLayer/XLockLayer-finance/blob/main/docs/architecture.md>

## License

MIT. See [LICENSE](LICENSE).
