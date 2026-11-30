## NPM
- Modern NPM (v7+) automatically installs peerDependencies

**LIbrary:**
- Dependencies from package.json will be install in parent app. It won't bundled it library
- devDependencies will be bundled into library. Bundlers do tree shaking and include them in bundle directly. Parent app does not need to install

**npm ls:**
- list down all the installed dependencies
- npm ls `<package>` shows from where it is installed


---
---
---


|  | npm install | npm install --production (or) NODE_ENV=production | npm install --legacy-peer-deps | npm ci | npm ci --omit=dev (or) NODE_ENV=production |
| ---------------- | ----------- | ------------------------------------------------- | ------------------------------ | ------ | ------------------------------------------ |
| dependencies | ✅ | ✅ | ✅ | ✅ | ✅ |
| devDependencies | ✅ | ❌ | ✅ | ✅ | ❌ |
| peerDependencies | ✅ | ✅ | ✅ (Bypass conflicts) | ✅ | ✅ |
  
---
---
---

| Behavior | npm install | npm ci |
| --------------------- | ---------------------------------------------- | --------------------------------------------------------- |
| Primary Source | Reads package.json to generate/update lockfile | Reads package-lock.json directly |
| node_modules Handling | Updates existing files incrementally | Deletes node_modules entirely before installing |
| Lockfile Changes | Can create/update package-lock.json | Never mutates package-lock.json |
| Mismatch Handling | Syncs lockfile to match package rules | Fails with an error if package.json and lockfile disagree |
| Installation Speed | Slower (calculates dependency tree) | Much faster (skips resolution step) |
  

---
---
---



| Feature / Term | .mjs | .cjs | .js | es (Format Target) |
| ---------------- | ------------------------ | -------------------------------------- | ----------------------------- | --------------------- |
| Type | File Extension | File Extension & Bundler Output Target | File Extension | Bundler Output Target |
| Module System | ESM (ECMAScript Modules) | CommonJS | Ambiguous (Context Dependent) | Generates ESM code |
| Imports | import ... from | require() | Depends on package.json | Uses import |
| Exports | export default / export | module.exports | Depends on package.json | Uses export |
| Top-Level Await | Allowed | Forbidden | Allowed if treated as ESM | Allowed |
| Node.js Defaults | __dirname unavailable | __dirname available | Depends on context | N/A |
  
  

