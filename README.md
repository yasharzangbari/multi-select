# Multi-Select Component

A modern, accessible, and feature-rich multi-select dropdown component built with React, TypeScript, and SCSS modules.

![React](https://img.shields.io/badge/React-19.2.0-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue.svg)
![Vite](https://img.shields.io/badge/Vite-7.2.4-purple.svg)

## 🎯 Features

- ✅ **Multi-Selection**: Select and deselect multiple options with ease
- 🔍 **Search & Filter**: Real-time filtering as you type
- ➕ **Dynamic Option Creation**: Add new options on-the-fly by pressing Enter
- ⌨️ **Keyboard Navigation**: Full keyboard support (Enter to add, Escape to close)
- 🎨 **Modern Styling**: Clean, customizable SCSS modules with CSS custom properties
- ♿ **Accessible**: Built with ARIA attributes and semantic HTML
- 🎯 **Click-Outside Detection**: Automatically closes when clicking outside
- 🚀 **Performance Optimized**: Uses React hooks (useMemo, useCallback) for optimal rendering
- 📦 **Reusable**: Fully controlled component that can be easily integrated into any project

## 📋 Table of Contents

- [Installation](#installation)
- [Quick Start](#quick-start)
- [Component API](#component-api)
- [Usage Examples](#usage-examples)
- [Styling](#styling)
- [Project Structure](#project-structure)
- [Development](#development)
- [Technologies Used](#technologies-used)

## 🚀 Installation

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd multi-select
npm install
```

## ⚡ Quick Start

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📖 Component API

### MultiSelect Props

| Prop             | Type                      | Required | Default       | Description                                    |
| ---------------- | ------------------------- | -------- | ------------- | ---------------------------------------------- |
| `options`        | `Option[]`                | ✅       | -             | Array of available options                     |
| `selectedValues` | `string[]`                | ✅       | -             | Array of currently selected option values      |
| `placeholder`    | `string`                  | ❌       | `"Select..."` | Placeholder text for the input                 |
| `onAddOption`    | `(value: string) => void` | ✅       | -             | Callback when a new option is added            |
| `onToggleOption` | `(value: string) => void` | ✅       | -             | Callback when an option is selected/deselected |

### Option Type

```typescript
interface Option {
  label: string; // Display text for the option
  value: string; // Unique identifier for the option
}
```

## 💡 Usage Examples

### Basic Usage

```tsx
import { useState, useCallback } from "react";
import { MultiSelect } from "./components";
import type { Option } from "./components/multi-select/types";

function App() {
  const [options, setOptions] = useState<Option[]>([
    { label: "React", value: "react" },
    { label: "Vue", value: "vue" },
    { label: "Angular", value: "angular" },
  ]);
  const [selectedSet, setSelectedSet] = useState<Set<string>>(new Set());

  const handleAddOption = useCallback((value: string) => {
    setOptions((prev) => {
      const exists = prev.some(
        (o) => o.value.toLowerCase() === value.toLowerCase()
      );
      if (exists) return prev;
      return [...prev, { label: value, value }];
    });
  }, []);

  const handleToggleOption = useCallback((value: string) => {
    setSelectedSet((prev) => {
      const next = new Set(prev);
      if (next.has(value)) {
        next.delete(value);
      } else {
        next.add(value);
      }
      return next;
    });
  }, []);

  return (
    <div style={{ width: 320 }}>
      <MultiSelect
        options={options}
        selectedValues={Array.from(selectedSet)}
        onAddOption={handleAddOption}
        onToggleOption={handleToggleOption}
      />
    </div>
  );
}
```

### With Custom Placeholder

```tsx
<MultiSelect
  options={options}
  selectedValues={selectedValues}
  placeholder="Choose your skills..."
  onAddOption={handleAddOption}
  onToggleOption={handleToggleOption}
/>
```

## 🎨 Styling

The component uses SCSS modules with CSS custom properties for easy customization. Key style variables can be found in `src/styles/tokens.scss`:

```scss
// Color tokens
--color-primary: #007bff;
--color-border: #e0e0e0;
--color-text: #333;
--color-background: #fff;

// Spacing tokens
--spacing-sm: 8px;
--spacing-md: 12px;
--spacing-lg: 16px;

// Border radius
--radius-sm: 4px;
--radius-md: 8px;
```

### Customizing Styles

To customize the appearance, you can:

1. **Override CSS Variables**: Define custom values in your global styles
2. **Modify Tokens**: Edit `src/styles/tokens.scss`
3. **Extend Component Styles**: Import and extend the SCSS module

## 📁 Project Structure

```
multi-select/
├── src/
│   ├── components/
│   │   ├── index.ts                    # Component exports
│   │   └── multi-select/
│   │       ├── index.ts                # Component export
│   │       ├── multi-select.tsx        # Main component logic
│   │       ├── multi-select.module.scss # Component styles
│   │       └── types.ts                # TypeScript definitions
│   ├── styles/
│   │   ├── index.scss                  # Global styles
│   │   └── tokens.scss                 # Design tokens
│   ├── App.tsx                         # Demo application
│   └── main.tsx                        # Application entry point
├── public/                             # Static assets
├── package.json                        # Dependencies and scripts
├── tsconfig.json                       # TypeScript configuration
├── vite.config.ts                      # Vite configuration
└── README.md                           # This file
```

## 🛠️ Development

### Available Scripts

```bash
# Start development server with HMR
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Key Features Implementation

#### 1. **Dynamic Option Creation**

Users can type a new value and press Enter to create a new option on the fly. The component checks for duplicates before adding.

#### 2. **Real-time Filtering**

As users type, the dropdown list filters to show only matching options using case-insensitive search.

#### 3. **Click-Outside Detection**

Uses a custom hook with `useEffect` and `useRef` to detect clicks outside the component and close the dropdown.

#### 4. **Performance Optimization**

- `useMemo` for filtered options and selected set
- `useCallback` for event handlers to prevent unnecessary re-renders
- Set data structure for O(1) selection lookup

#### 5. **Keyboard Support**

- **Enter**: Add new option or toggle selection
- **Escape**: Close dropdown
- **Click**: Open dropdown and focus input

## 🔧 Technologies Used

- **[React 19.2.0](https://react.dev/)**: UI library with latest features
- **[TypeScript 5.9.3](https://www.typescriptlang.org/)**: Type-safe development
- **[Vite 7.2.4](https://vite.dev/)**: Fast build tool and dev server
- **[SCSS](https://sass-lang.com/)**: Enhanced CSS with variables and nesting
- **[React Icons](https://react-icons.github.io/react-icons/)**: Icon library (FaAngleDown, FaCheck)
- **[classnames](https://github.com/JedWatson/classnames)**: Conditional className utility
- **[ESLint](https://eslint.org/)**: Code linting and best practices

## 🎯 Component Behavior

### Opening the Dropdown

- Click anywhere on the control area
- Input automatically focuses when opened

### Selecting Options

- Click on any option to toggle selection
- Selected options show a checkmark icon
- Selected state is visually distinct

### Adding New Options

1. Type the desired option name
2. Press Enter
3. New option is added to the list
4. Input clears automatically
5. Prevents duplicate entries (case-insensitive)

### Filtering

- Type in the input to filter options
- Shows "Press Enter to add" when no matches found
- Clear input to see all options again

### Closing the Dropdown

- Click outside the component
- Press Escape key

## 🌟 Future Enhancements

Potential features for future development:

- [ ] Multi-select chip display (show selected items as chips)
- [ ] Select all / Clear all buttons
- [ ] Option grouping
- [ ] Async option loading
- [ ] Infinite scroll for large option lists
- [ ] Custom option rendering
- [ ] Disabled state for options
- [ ] Max selection limit
- [ ] Keyboard navigation through options (Arrow keys)
