# React Micro-Frontend POC

A proof-of-concept for a React-based micro-frontend architecture demonstrating **independent React versions** (React 18 in host and React 17 in remote) with complete isolation using **Web Components**.

## 🎯 Key Features

✅ **Different React Versions**: Host uses React 18, Remote uses React 17  
✅ **Complete Isolation**: Web Component boundary prevents version conflicts  
✅ **Props Communication**: Parent to child via HTML attributes  
✅ **Independent Routing**: Both apps have their own React Router  
✅ **TypeScript**: Full type safety for both applications  
✅ **Vite-Based**: Fast dev server and optimized builds  

## 📁 Project Structure

```
react-microfronend-poc/
├── host/                      # Host application (React 18)
│   ├── src/
│   │   ├── App.tsx           # Main app with routing
│   │   ├── App.css           # Host styles
│   │   ├── main.tsx
│   │   └── components/
│   │       └── RemoteContainer.tsx  # Web Component loader
│   ├── vite.config.ts        # Vite + Module Federation
│   ├── tsconfig.json
│   └── package.json
│
├── remote/                    # Remote application (React 17)
│   ├── src/
│   │   ├── RemoteApp.tsx     # Component with internal routing
│   │   ├── RemoteApp.css     # Remote styles
│   │   ├── defineRemoteElement.tsx  # Web Component wrapper
│   │   ├── main.tsx
│   │   └── index.css
│   ├── vite.config.ts        # Vite + Module Federation
│   ├── tsconfig.json
│   └── package.json
│
└── README.md (this file)
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
# Install host dependencies
cd host
npm install

# Install remote dependencies (in another terminal)
cd remote
npm install
```

### 2. Run Development Servers

```bash
# Terminal 1: Host (runs on http://localhost:5173)
cd host
npm run dev

# Terminal 2: Remote (runs on http://localhost:5174)
cd remote
npm run dev

# Terminal 3 (optional): Serve remote dist for production-like testing
cd remote
npx http-server dist -p 5174 --cors
```

### 3. Build for Production

```bash
# Build host
cd host
npm run build

# Build remote
cd remote
npm run build
```

## 🏗️ Architecture

### Web Component Isolation

The remote React 17 app is wrapped in a **Web Component** (`<remote-app-element>`), which acts as a boundary between the host and remote applications:

```
Host App (React 18)
  └── RemoteContainer
      └── <remote-app-element> (Web Component)
          └── Remote App (React 17)
```

**Benefits:**
- 🔒 Complete React instance isolation
- 📦 Each app has independent dependencies
- 🔄 Props passed via HTML attributes
- ⚡ Lazy-loaded on demand

### Prop Communication

Props flow from host to remote via HTML attributes:

```tsx
// Host (App.tsx)
<RemoteContainer userId="John Doe" theme="light" />

// RemoteContainer passes as attributes
<remote-app-element user-id="John Doe" theme="light" />

// Remote app reads from attributes
interface RemoteAppProps {
  'user-id'?: string;
  theme?: string;
}
```

## 🛣️ Navigation

Both applications have independent routing:

**Host Routes:**
- `/` - Home (User ID configuration)
- `/about` - About the POC
- `/remote` - Remote component page

**Remote Routes (inside Web Component):**
- `/` - Dashboard (with counter and user ID display)
- `/settings` - Settings (shows user info from host)
- `/about` - About remote app

## 📝 Configuration Files

### Module Federation (Vite)

**Host** (`host/vite.config.ts`):
```typescript
remotes: {
  remote_app: 'http://localhost:5174/assets/remoteEntry.js'
}
```

**Remote** (`remote/vite.config.ts`):
```typescript
exposes: {
  './RemoteElement': './src/defineRemoteElement.tsx'
}
```

## 🧪 Testing the Setup

1. **Navigate to host**: http://localhost:5173
2. **Set User ID** in the header (e.g., "John Doe")
3. **Go to Remote page** to see the remote component
4. **Navigate inside remote app** (Dashboard → Settings → About)
5. **Check Settings page** to see User ID passed from host
6. **Change User ID** in header, see it update in remote app's Settings

## 🔧 Build Tools & Dependencies

**Build System:** Vite 5.0.0  
**Module Federation:** @originjs/vite-plugin-federation v1.3.5  
**Host React:** React 18.2.0 + React Router v7.9.6  
**Remote React:** React 17.0.2 + React Router v6.x  
**Language:** TypeScript  

## 📚 Key Files Explained

| File | Purpose |
|------|---------|
| `host/src/App.tsx` | Host app with routing, User ID input |
| `host/src/components/RemoteContainer.tsx` | Loads and mounts Web Component |
| `remote/src/RemoteApp.tsx` | Remote UI with its own routing |
| `remote/src/defineRemoteElement.tsx` | Web Component wrapper for isolation |

## ⚙️ How It Works (Technical)

1. **Build Time**: Module Federation exposes `RemoteElement` from remote app
2. **Runtime**: Host dynamically imports remote module via `import('remote_app/RemoteElement')`
3. **Initialization**: Remote exports a function to register the Web Component globally
4. **Prop Passing**: Host sets HTML attributes on the Web Component element
5. **Reactivity**: Web Component listens to `attributeChangedCallback` and re-renders remote app

## 🎓 Learning Resources

This POC demonstrates:
- Web Components for micro-frontend isolation
- Module Federation with @originjs
- Vite configuration for multiple apps
- Cross-React-version communication
- Independent routing in each app
- HTML attribute-based prop passing

## 🚀 Next Steps

To extend this POC:
- Add error boundaries
- Implement shared utilities library
- Add inter-app event communication
- Deploy remote to CDN
- Add more remote apps

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Host Application

```bash
cd host
npm install
npm run dev    # Start dev server on port 5173
npm run build  # Build for production
```

### Remote Application

```bash
cd remote
npm install
npm run dev    # Start dev server on port 5174
npm run build  # Build for production
```

## Running the POC

1. **Terminal 1** - Start the remote app:
```bash
cd remote
npm install
npm run dev
```

2. **Terminal 2** - Start the host app:
```bash
cd host
npm install
npm run dev
```

3. Open your browser: http://localhost:5173

You should see:
- Host application header (using React 18)
- Remote application component loaded in an isolated container (using React 17)
- Both apps functioning independently with their own React instances

## Technical Details

### Module Federation Configuration

**Host (`vite.config.ts`):**
```typescript
federation({
  name: 'host_app',
  remotes: {
    remote_app: 'http://localhost:5174/dist/remoteEntry.js',
  },
  shared: {
    react: { singleton: false, requiredVersion: '^18.0.0' },
    'react-dom': { singleton: false, requiredVersion: '^18.0.0' },
  },
})
```

**Remote (`vite.config.ts`):**
```typescript
federation({
  name: 'remote_app',
  filename: 'remoteEntry.js',
  exposes: {
    './RemoteApp': './src/RemoteApp.tsx',
  },
  shared: {
    react: { singleton: false, requiredVersion: '^17.0.0' },
    'react-dom': { singleton: false, requiredVersion: '^17.0.0' },
  },
})
```

### Why No Shared Dependencies?

Setting `singleton: false` ensures:
- Each app loads its own React version
- No version negotiation between host and remote
- Prevents "multiple React instances" warnings
- Guarantees compatibility despite version differences

## Development Tips

### Debugging
- Open Chrome DevTools → Sources
- Both React instances are visible in the global scope
- Use React DevTools to inspect each app separately

### Modifying Remote App
- Changes to `/remote/src/**` auto-reload in dev mode
- Host will automatically reload the updated remote module

### Building for Production
Both apps build independently:
```bash
cd host && npm run build   # Creates dist/
cd remote && npm run build # Creates dist/ with remoteEntry.js
```

In production, update the remote URL in host's `vite.config.ts`:
```typescript
remotes: {
  remote_app: 'https://your-remote-app-domain.com/dist/remoteEntry.js',
}
```

## Key Learning Points

1. **Module Federation** allows dynamic micro-frontend architecture
2. **Singleton: false** enables multiple versions of the same package
3. **Separate DOM roots** provide natural isolation boundaries
4. **Dynamic imports** enable lazy loading and code splitting
5. **TypeScript** helps maintain type safety across module boundaries

## Potential Extensions

- Add more remote modules
- Implement shared components (intentionally)
- Add inter-app communication via event listeners
- Implement state management across micro-frontends
- Add error boundaries for better error handling
- Implement versioning strategy for remote updates

## Troubleshooting

### Remote app not loading
- Ensure remote dev server is running on port 5174
- Check browser console for network errors
- Verify the remoteEntry.js URL is correct

### CSS conflicts
- Remote styles are scoped to their container
- Override with higher specificity if needed
- Consider using CSS modules or BEM naming

### React instance warnings
- This is expected behavior with different versions
- Not an error - intentional isolation
- Check console for actual errors vs warnings

## Resources

- [Module Federation Plugin](https://github.com/originjs/vite-plugin-federation)
- [Webpack Module Federation](https://webpack.js.org/concepts/module-federation/)
- [React 17 Documentation](https://react.org/)
- [React 18 Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)

---

**Created**: November 2025  
**Purpose**: POC demonstrating micro-frontend architecture with independent React versions
