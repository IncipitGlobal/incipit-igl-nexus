
# Complete Color Palette for Both Themes

### 🌟 Primary Brand Colors (Same for both themes)
```css
--primary: 262 83% 58%;           /* #a855f7 - Purple primary */
--primary-glow: 262 100% 65%;     /* #b575ff - Lighter purple glow */
```

---

## 🌞 Light Theme Colors

### Background & Surface
```css
--background: 0 0% 100%;          /* #ffffff - Pure white */
--card: 0 0% 100%;               /* #ffffff - White cards */
--popover: 0 0% 100%;            /* #ffffff - White popovers */
```

### Text & Foreground
```css
--foreground: 240 10% 3.9%;      /* #0f0f23 - Dark text */
--card-foreground: 240 10% 3.9%; /* #0f0f23 - Dark card text */
--popover-foreground: 240 10% 3.9%; /* #0f0f23 - Dark popover text */
--primary-foreground: 0 0% 98%;   /* #fafafa - Light text on primary */
```

### Secondary & Muted
```css
--secondary: 240 4.8% 95.9%;     /* #f1f5f9 - Light gray */
--secondary-foreground: 240 5.9% 10%; /* #1e293b - Dark text on secondary */
--muted: 240 4.8% 95.9%;         /* #f1f5f9 - Light gray muted */
--muted-foreground: 240 3.8% 46.1%; /* #64748b - Medium gray text */
--accent: 240 4.8% 95.9%;        /* #f1f5f9 - Light gray accent */
--accent-foreground: 240 5.9% 10%; /* #1e293b - Dark accent text */
```

### Borders & Inputs
```css
--border: 240 5.9% 90%;          /* #e2e8f0 - Light border */
--input: 240 5.9% 90%;           /* #e2e8f0 - Light input border */
--ring: 262 83% 58%;             /* #a855f7 - Purple focus ring */
```

### Chart Colors (Light Theme)
```css
--chart-1: 262 83% 58%;          /* #a855f7 - Purple */
--chart-2: 197 71% 55%;          /* #38bdf8 - Blue */
--chart-3: 42 87% 45%;           /* #eab308 - Yellow */
--chart-4: 119 95% 35%;          /* #22c55e - Green */
--chart-5: 0 79% 56%;            /* #ef4444 - Red */
```

### Light Theme Gradients
```css
--gradient-primary: linear-gradient(135deg, hsl(262 83% 58%), hsl(262 100% 65%));
--gradient-secondary: linear-gradient(135deg, hsl(197 71% 55%), hsl(197 100% 70%));
--gradient-success: linear-gradient(135deg, hsl(119 95% 35%), hsl(119 100% 45%));
--gradient-warning: linear-gradient(135deg, hsl(42 87% 45%), hsl(42 100% 55%));
```

### Light Theme Shadows
```css
--shadow-glow: 0 0 40px hsl(262 83% 58% / 0.2);
--shadow-card: 0 1px 3px 0 hsl(240 5.9% 10% / 0.1), 0 1px 2px -1px hsl(240 5.9% 10% / 0.1);
```

---

## 🌙 Dark Theme Colors

### Background & Surface
```css
--background: 240 10% 3.9%;      /* #0f0f23 - Dark background */
--card: 240 10% 3.9%;           /* #0f0f23 - Dark cards */
--popover: 240 10% 3.9%;        /* #0f0f23 - Dark popovers */
```

### Text & Foreground
```css
--foreground: 0 0% 98%;          /* #fafafa - Light text */
--card-foreground: 0 0% 98%;     /* #fafafa - Light card text */
--popover-foreground: 0 0% 98%;  /* #fafafa - Light popover text */
--primary-foreground: 210 40% 98%; /* #fafafa - Light text on primary */
```

### Secondary & Muted
```css
--secondary: 240 3.7% 15.9%;     /* #27272a - Dark gray */
--secondary-foreground: 0 0% 98%; /* #fafafa - Light text on secondary */
--muted: 240 3.7% 15.9%;         /* #27272a - Dark gray muted */
--muted-foreground: 240 5% 64.9%; /* #a1a1aa - Light gray text */
--accent: 240 3.7% 15.9%;        /* #27272a - Dark gray accent */
--accent-foreground: 0 0% 98%;    /* #fafafa - Light accent text */
```

### Borders & Inputs
```css
--border: 240 3.7% 15.9%;        /* #27272a - Dark border */
--input: 240 3.7% 15.9%;         /* #27272a - Dark input border */
--ring: 262 83% 58%;             /* #a855f7 - Purple focus ring */
```

### Chart Colors (Dark Theme - More Vibrant)
```css
--chart-1: 262 83% 58%;          /* #a855f7 - Purple */
--chart-2: 197 71% 73%;          /* #7dd3fc - Light blue */
--chart-3: 42 87% 55%;           /* #fbbf24 - Yellow */
--chart-4: 119 95% 85%;          /* #86efac - Light green */
--chart-5: 10 79% 66%;           /* #fb7185 - Light red */
```

### Dark Theme Gradients
```css
--gradient-primary: linear-gradient(135deg, hsl(262 83% 58%), hsl(262 100% 65%));
--gradient-secondary: linear-gradient(135deg, hsl(197 71% 73%), hsl(197 100% 80%));
--gradient-success: linear-gradient(135deg, hsl(119 95% 85%), hsl(119 100% 90%));
--gradient-warning: linear-gradient(135deg, hsl(42 87% 55%), hsl(42 100% 65%));
```

### Dark Theme Shadows
```css
--shadow-glow: 0 0 40px hsl(262 83% 58% / 0.3);
--shadow-card: 0 4px 6px -1px hsl(240 10% 3.9% / 0.1), 0 2px 4px -1px hsl(240 10% 3.9% / 0.06);
```

---

## 🎨 Usage in Tailwind Classes

### Background Colors
```jsx
className="bg-background"           // Adaptive background
className="bg-card"                 // Card background
className="bg-primary"              // Primary purple
className="bg-gradient-primary"     // Primary gradient
```

### Text Colors
```jsx
className="text-foreground"         // Main text
className="text-muted-foreground"   // Muted text
className="text-primary"            // Primary purple text
className="text-chart-1"            // Chart color 1 (purple)
```

### Border Colors
```jsx
className="border-border"           // Standard border
className="border-primary"          // Primary border
className="ring-ring"               // Focus ring
```

---

## 📋 Quick Copy-Paste for New Projects

### CSS Variables (Light Theme)
```css
:root {
  --background: 0 0% 100%;
  --foreground: 240 10% 3.9%;
  --primary: 262 83% 58%;
  --primary-foreground: 0 0% 98%;
  --chart-1: 262 83% 58%;
  --chart-2: 197 71% 55%;
  --chart-3: 42 87% 45%;
  --chart-4: 119 95% 35%;
  --chart-5: 0 79% 56%;
}
```

### CSS Variables (Dark Theme)
```css
.dark {
  --background: 240 10% 3.9%;
  --foreground: 0 0% 98%;
  --primary: 262 83% 58%;
  --primary-foreground: 210 40% 98%;
  --chart-1: 262 83% 58%;
  --chart-2: 197 71% 73%;
  --chart-3: 42 87% 55%;
  --chart-4: 119 95% 85%;
  --chart-5: 10 79% 66%;
}
```

### Tailwind Config Extension
```js
colors: {
  chart: {
    '1': 'hsl(var(--chart-1))',
    '2': 'hsl(var(--chart-2))',
    '3': 'hsl(var(--chart-3))',
    '4': 'hsl(var(--chart-4))',
    '5': 'hsl(var(--chart-5))'
  }
}
```

---

## 🌈 Color Psychology & Usage

- **Purple (#a855f7)**: Trust, creativity, premium feel
- **Blue (#38bdf8/#7dd3fc)**: Reliability, data, analytics  
- **Yellow (#eab308/#fbbf24)**: Attention, warnings, highlights
- **Green (#22c55e/#86efac)**: Success, growth, positive metrics
- **Red (#ef4444/#fb7185)**: Alerts, errors, negative changes

## 📱 Responsive Considerations

All colors automatically adapt between light and dark themes using CSS custom properties. The theme toggle smoothly transitions between modes with a 300ms duration.
