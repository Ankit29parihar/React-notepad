# 🎯 Quick Reference Guide

## Project Structure

```
React-notepad/
├── src/
│   ├── App.jsx                 # Main component with state logic
│   ├── components/
│   │   ├── Layout.jsx         # App wrapper, header, footer
│   │   ├── NoteForm.jsx       # Add notes form
│   │   ├── NotesList.jsx      # Grid of all notes
│   │   └── NoteCard.jsx       # Individual note card
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles
├── package.json
├── vite.config.js
├── eslint.config.js
└── index.html
```

## Component Props Flow

```
App (State: title, details, notes)
 ├─→ Layout
 │   ├─→ NoteForm
 │   │   Props: title, details, onTitleChange, onDetailsChange, onSubmit
 │   └─→ NotesList
 │       ├─→ NoteCard (multiple)
 │       │   Props: note, index, onDelete
 │       └─→ Empty State
```

## State Management

### App State
```javascript
- title: string              // Current form title
- details: string           // Current form details
- notes: Array<Note>        // [{ title, details }, ...]
```

### Note Object
```javascript
{
  title: string,     // Max 50 chars
  details: string    // Max 500 chars
}
```

## Available Scripts

```bash
# Development
npm run dev       # Start dev server (port 5173)

# Production
npm run build     # Build for production
npm run preview   # Preview production build

# Quality
npm run lint      # Run ESLint
```

## Key Features

| Feature | Location | Details |
|---------|----------|---------|
| Add Note | `NoteForm.jsx` | Form validation, trim inputs |
| Display Notes | `NotesList.jsx` | Grid layout, empty state |
| Individual Card | `NoteCard.jsx` | Delete button, responsive sizing |
| Layout | `Layout.jsx` | Header, footer, sticky positioning |

## Styling System

### Tailwind Utilities Used
```
Colors:
  - slate-* (neutral)
  - blue-* (primary)
  - red-* (destructive)
  - amber-*, orange-* (card backgrounds)

Spacing: px-4, py-3, gap-4, etc.

Effects:
  - shadow-md, shadow-lg (shadows)
  - rounded-lg, rounded-xl (corners)
  - hover:*, focus:* (states)
  - transition-all (animations)

Responsive:
  - grid-cols-1 (mobile)
  - lg:grid-cols-3 (desktop)
```

## Event Handlers

| Handler | Triggered By | Action |
|---------|--------------|--------|
| `handleAddNote` | Form submit | Add note to beginning |
| `handleDeleteNote` | Delete button | Remove note with confirmation |
| `handleTitleChange` | Title input | Update title state |
| `handleDetailsChange` | Details textarea | Update details state |

## Best Practices Implemented

✅ **State Updates**: Functional updates with prevState
✅ **Immutability**: Filter instead of splice for deletion
✅ **Validation**: Empty check before adding
✅ **UX**: Confirmation on delete, disabled button on invalid form
✅ **Accessibility**: Labels, aria-labels, semantic HTML
✅ **Performance**: Memoization-ready component structure
✅ **Code Quality**: JSDoc comments, clear naming
✅ **Responsiveness**: Mobile-first, 1 → 2 columns layout

## Customization Tips

### Change Primary Color
Find `from-blue-500` and `to-blue-600` throughout components and replace with your color.

### Change Card Height
In `NoteCard.jsx`, adjust the `line-clamp-6` to `line-clamp-4` or `line-clamp-8`.

### Adjust Spacing
Modify gap values in grid classes: `gap-4`, `gap-6`, `gap-8`.

### Theme Toggle (Future)
Add dark mode toggle in `Layout.jsx` using `useEffect` and `localStorage`.

### Local Storage (Future)
Wrap `notes` state with `useEffect`:
```javascript
useEffect(() => {
  localStorage.setItem('notes', JSON.stringify(notes));
}, [notes]);
```

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Build fails | Clear `node_modules` and reinstall |
| Styles not applied | Check Tailwind CSS import in `index.css` |
| State not updating | Use functional state updates |
| Layout breaks on mobile | Check responsive classes (lg:*) |
| Notes disappear on refresh | Add localStorage integration |

## Performance Metrics

- ⚡ Fast build times (Vite)
- 📦 Small bundle size (React 19 + Tailwind)
- 🎨 No animation libraries overhead
- 🔄 Optimized re-renders with functional updates
- 📱 Mobile-optimized CSS

## Developer Experience

- ✨ Hot module reload in dev
- 🔍 Modern tooling with Vite
- 🎯 Clear component structure
- 📝 Well-documented code
- 🧹 ESLint configured

## Deployment

1. **Build**: `npm run build`
2. **Output**: `dist/` folder
3. **Deploy**: Upload `dist/` to any static host
   - Vercel, Netlify, GitHub Pages, etc.

---

**Happy coding! 🚀**
