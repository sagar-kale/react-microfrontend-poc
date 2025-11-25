# Quick Start Guide

## Installation

### 1. Install Host Dependencies
```bash
cd host
npm install
```

### 2. Install Remote Dependencies
```bash
cd remote
npm install
```

## Running Development Servers

**Run each command in a separate terminal:**

### Terminal 1: Remote App (React 17)
```bash
cd remote
npm run dev
```
Runs on: **http://localhost:5174**

### Terminal 2: Host App (React 18)
```bash
cd host
npm run dev
```
Runs on: **http://localhost:5173**

### Terminal 3 (Optional): Serve Remote for Production Testing
```bash
cd remote
npx http-server dist -p 5174 --cors
```

## Open in Browser

Navigate to:
```
http://localhost:5173
```

## Testing the Setup

1. **Set User ID**: Enter a user ID in the header (e.g., "John Doe")
2. **Navigate**: Click navigation links at the top
   - Home - Configure user
   - About - Learn about the POC
   - Remote - See the remote component
3. **Interact with Remote**:
   - Click Dashboard link inside the remote app
   - Use the counter buttons (Increment/Decrement/Reset)
   - Go to Settings to see the User ID from host
   - Check About for architecture info
4. **Real-time Updates**: Change User ID in header, see it update in remote's Settings page

## Building for Production

### Build Host
```bash
cd host
npm run build
```
Output: `host/dist/`

### Build Remote
```bash
cd remote
npm run build
```
Output: `remote/dist/`

## Verify Installation

If everything works correctly, you should see:

✅ Host app with purple header  
✅ Remote component (React 17) inside a white container  
✅ Navigation links working in both host and remote  
✅ User ID passed from host to remote app  
✅ Counter working in remote dashboard  

## Troubleshooting

**Remote app not loading?**
- Make sure both dev servers are running
- Check browser console for errors
- Verify ports 5173 and 5174 are not in use

**User ID not updating in remote?**
- Make sure you're on the Remote page
- Navigate to Settings in the remote app to see the user ID
- Check that you clicked the "Set" button in header

**Port already in use?**
- Kill processes on port 5173/5174 or use different ports in vite.config.ts
## Building for Production

### Build Host
```bash
cd host
npm run build
```

### Build Remote
```bash
cd remote
npm run build
```

Both will create `dist/` folders with production-optimized code.

## Common Issues & Solutions

### Issue: "Failed to fetch remoteEntry.js"
**Solution**: Make sure the remote app is running on port 5174
```bash
cd remote
npm run dev
```

### Issue: Remote app not loading
**Solution**: Check browser console (F12) for errors
- Clear browser cache (Ctrl+Shift+Delete)
- Ensure both terminals show no errors

### Issue: Styles look weird
**Solution**: This is normal with different React versions
- Remote app styles are scoped to its container
- Refresh the page

### Issue: Type errors in VS Code
**Solution**: Close and reopen VS Code after installing dependencies

## Development Workflow

### Editing Host App
- Edit files in `host/src/`
- Changes auto-reload on port 5173
- Remote app keeps running (no manual restart needed)

### Editing Remote App
- Edit files in `remote/src/`
- Changes auto-reload on port 5174
- Host app detects the update and reloads the remote

### Type Checking
```bash
# Check host types
cd host && npm run type-check

# Check remote types
cd remote && npm run type-check
```

## File Structure Quick Reference

```
host/
├── src/main.tsx           ← Entry point
├── src/App.tsx            ← Main component
├── src/components/RemoteContainer.tsx  ← Loads remote app
└── vite.config.ts         ← Module Federation config

remote/
├── src/main.tsx           ← Entry point
├── src/RemoteApp.tsx      ← Component to expose
└── vite.config.ts         ← Module Federation config
```

## Next Steps

### To Extend the POC:

1. **Add More Remote Apps**
   - Create another `micro-app-2/` folder
   - Follow same setup pattern
   - Update host remotes config

2. **Add Shared Components**
   - Create a shared component library
   - Configure federation to expose components
   - Import in both host and remote

3. **Add Communication**
   - Use event listeners between apps
   - Implement pub/sub pattern
   - Or use localStorage for simple data sharing

4. **Add Error Boundaries**
   - Wrap RemoteContainer in error boundary
   - Gracefully handle remote app failures
   - Show fallback UI

5. **Deploy to Production**
   - Host on separate domains
   - Update remote URLs in vite.config.ts
   - Implement versioning strategy

## Resources

- [ARCHITECTURE.md](./ARCHITECTURE.md) - Deep dive into isolation strategy
- [README.md](./README.md) - Full documentation
- [@originjs/vite-plugin-federation](https://github.com/originjs/vite-plugin-federation)
- [Module Federation Docs](https://webpack.js.org/concepts/module-federation/)

---

**Questions?** Check ARCHITECTURE.md for technical details!
