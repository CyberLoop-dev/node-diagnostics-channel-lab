<p align="center"><img src="https://capsule-render.vercel.app/api?type=waving&color=0:111827,100:22c55e&height=180&section=header&text=Node%20Diagnostics%20Channel%20Lab&fontSize=34&fontColor=ffffff" width="100%" alt="Node Diagnostics Channel Lab banner"></p>
<p align="center"><img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=19&pause=1000&color=22c55e&center=true&vCenter=true&width=680&lines=Publish%20diagnostic%20events%20and%20subscribe%20safely" alt="Animated project tagline"></p>
<p align="center"><img src="assets/mark.svg" width="100" alt="Node Diagnostics Channel Lab custom mark"></p>
<p align="center"><img src="https://img.shields.io/github/license/CyberLoop-dev/node-diagnostics-channel-lab?style=flat-square" alt="License"><img src="https://img.shields.io/github/languages/top/CyberLoop-dev/node-diagnostics-channel-lab?style=flat-square" alt="Language"><img src="https://img.shields.io/github/stars/CyberLoop-dev/node-diagnostics-channel-lab?style=flat-square" alt="Stars"><img src="https://img.shields.io/github/last-commit/CyberLoop-dev/node-diagnostics-channel-lab?style=flat-square" alt="Last commit"></p>

## 🧭 Overview
A dependency-free Node.js example of the built-in `node:diagnostics_channel` API. It publishes operation lifecycle messages, observes them through named channels, and returns an unsubscribe function to clean up subscribers.

## ✨ Features
- 📡 Create named diagnostic channels for operation start and completion.
- 🧾 Publish structured messages without coupling the publisher to a logger.
- 👂 Subscribe to channel messages and inspect the channel name.
- 🧹 Unsubscribe handlers through a cleanup function.
- 🧪 Run tests with Node's built-in test runner.

## 🎬 Demo
No hosted demo is published. Run the project locally using the steps below; all processing stays on your device.

## 🚀 Quick Start
Requires Node.js 18 or newer.
```bash
npm start
npm test
```
The demo prints two JSON diagnostic events to the terminal.

## 🧰 Tech Stack
- Node.js 18+ `node:diagnostics_channel`
- ECMAScript modules
- Built-in `node:test` and `node:assert`

## 🗂️ Folder Structure
```text
node-diagnostics-channel-lab/
├── assets/mark.svg
├── src/demo.js
├── test/demo.test.js
├── .gitignore
├── LICENSE
├── package.json
└── README.md
```

## 🗺️ Roadmap
- [ ] Add a nested channel group for database-like operations.
- [ ] Demonstrate `hasSubscribers` before building expensive messages.
- [ ] Compare diagnostics channels with ordinary EventEmitter listeners.

## 🤝 Contributing
Issues and pull requests are welcome. Keep changes small, document behavior, and add tests for new logic where practical.

## 📄 License
Released under the [MIT License](LICENSE).

<p align="center"><img src="https://capsule-render.vercel.app/api?type=waving&color=0:22c55e,100:111827&height=100&section=footer" width="100%" alt="Footer wave"></p>
