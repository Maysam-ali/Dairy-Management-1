# 🎨 Dairy Management System - Styling Guidelines

## Design Philosophy

The dairy management system uses a modern, professional design with:
- **Color Gradients:** For visual interest and depth
- **Smooth Animations:** For professional interactions
- **Clear Hierarchy:** For intuitive information presentation
- **Responsive Design:** For all device sizes
- **Accessibility:** For inclusive user experience

---

## Color Palette

### Primary Colors
```css
Primary Purple:    #667eea
Secondary Purple:  #764ba2
Success Green:     #43e97b
Teal Accent:       #38f9d7
```

### Secondary Colors
```css
Danger Red:        #f5576c
Warning Orange:    #ff9800
Info Blue:         #2196f3
Text Dark:         #2c3e50
Text Gray:         #666
Text Light:        #999
```

### Backgrounds
```css
White:             #ffffff
Light Gray:        #f8f9fa
Lighter Gray:      #e9ecef
Lightest Gray:     #f0f3ff
```

---

## Typography

### Font Stack
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
```

### Font Sizes
```css
h1: 36px - 32px (primary headings)
h2: 32px - 28px (page titles)
h3: 20px - 18px (section titles)
h4: 16px - 15px (card titles)
Body: 14px (default text)
Small: 12px - 13px (labels, hints)
```

### Font Weights
```css
Regular: 400
Semibold: 600
Bold: 700
Extra Bold: 800
```

---

## Spacing System

### Unit: 8px grid
```css
4px:   0.25rem  (minimal)
8px:   0.5rem   (xs)
12px:  0.75rem  (sm)
16px:  1rem     (md)
20px:  1.25rem  (lg)
24px:  1.5rem   (xl)
32px:  2rem     (2xl)
40px:  2.5rem   (3xl)
```

### Padding Examples
```css
.card { padding: 24px; }
.button { padding: 12px 24px; }
.input { padding: 13px 16px; }
.container { padding: 30px 20px; }
```

---

## Shadow System

### Subtle Shadow
```css
box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
```

### Medium Shadow
```css
box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
```

### Heavy Shadow (Hover)
```css
box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
```

### Component Shadows
```css
/* Cards */
box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);

/* Buttons (Primary) */
box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);

/* Buttons (Hover) */
box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
```

---

## Border Radius

```css
Input Fields:    8px
Buttons:         8px
Cards:           12px
Badges:          20px
Large Cards:     12px
Small Elements:  4px - 6px
```

---

## Gradient Patterns

### Purple Gradient (Primary)
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Green Gradient (Success)
```css
background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
```

### Red Gradient (Danger)
```css
background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
```

### Blue Gradient (Info)
```css
background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
```

### Subtle Gradient (Background)
```css
background: linear-gradient(135deg, #f8f9fa 0%, #e3f2fd 100%);
```

---

## Button Styles

### Primary Button
```css
.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
}
```

### Secondary Button
```css
.btn-secondary {
  background: linear-gradient(135deg, #e9ecef 0%, #dee2e6 100%);
  color: #333;
  border: 2px solid #dee2e6;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
}

.btn-secondary:hover {
  border-color: #adb5bd;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}
```

### Danger Button
```css
.btn-danger {
  background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(220, 53, 69, 0.3);
}

.btn-danger:hover {
  box-shadow: 0 6px 20px rgba(220, 53, 69, 0.4);
  transform: translateY(-2px);
}
```

---

## Card Component

### Basic Card
```css
.card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  border-top: 5px solid #667eea;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

.card:hover {
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
  transform: translateY(-4px);
}
```

### Gradient Card
```css
.gradient-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 32px 25px;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.25);
  position: relative;
  overflow: hidden;
}

.gradient-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.1);
  opacity: 0;
  transition: opacity 0.3s;
}

.gradient-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 32px rgba(102, 126, 234, 0.35);
}

.gradient-card:hover::before {
  opacity: 1;
}
```

---

## Form Elements

### Input Field
```css
input, textarea, select {
  padding: 13px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  font-family: inherit;
  background: white;
  transition: all 0.3s;
}

input:focus, textarea:focus, select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.15);
  transform: translateY(-2px);
}
```

### Form Container
```css
.form-container {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 30px;
  border-radius: 12px;
  border-left: 5px solid #667eea;
}

.form-container h3 {
  color: #2c3e50;
  margin-bottom: 20px;
  font-size: 20px;
  font-weight: 700;
}
```

---

## Animation Keyframes

### Fade In
```css
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.4s ease-out;
}
```

### Slide In Left
```css
@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.animate-slideInLeft {
  animation: slideInLeft 0.4s ease-out;
}
```

### Pulse
```css
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

---

## Hover Effects

### Elevation (Most Common)
```css
.element {
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

.element:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
}
```

### Subtle Scale
```css
.element:hover {
  transform: scaleX(1.01);
}
```

### Color Transition
```css
.element {
  color: #666;
  transition: color 0.3s;
}

.element:hover {
  color: #667eea;
}
```

---

## Responsive Patterns

### Mobile-First Grid
```css
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

### Breakpoints
```css
/* Mobile: < 768px */
/* Tablet: 768px - 1023px */
/* Desktop: ≥ 1024px */

@media (max-width: 768px) {
  /* Mobile styles */
}

@media (min-width: 768px) and (max-width: 1023px) {
  /* Tablet styles */
}

@media (min-width: 1024px) {
  /* Desktop styles */
}
```

---

## Utility Classes

### Display
```css
.d-flex { display: flex; }
.d-grid { display: grid; }
.d-none { display: none; }
.d-block { display: block; }
```

### Text
```css
.text-center { text-align: center; }
.text-right { text-align: right; }
.text-left { text-align: left; }
.text-muted { color: #999; }
.text-success { color: #43e97b; font-weight: 600; }
.text-danger { color: #f5576c; font-weight: 600; }
```

### Spacing
```css
.mt-1 { margin-top: 0.5rem; }
.mt-2 { margin-top: 1rem; }
.mt-3 { margin-top: 1.5rem; }
.mb-1 { margin-bottom: 0.5rem; }
.p-1 { padding: 0.5rem; }
.p-2 { padding: 1rem; }
```

---

## Best Practices

### Do's ✅
- Use the defined color palette
- Apply consistent spacing using the 8px grid
- Use CSS Grid and Flexbox for layouts
- Implement smooth transitions
- Test on mobile devices
- Follow the shadow system
- Use semantic HTML

### Don'ts ❌
- Don't use hard-coded colors outside the palette
- Don't create custom shadows
- Don't use `!important` rules
- Don't remove focus states
- Don't skip mobile optimization
- Don't use outdated layout techniques (float)
- Don't ignore contrast requirements

---

## Development Tips

1. **Use CSS Variables for Colors:**
   ```css
   :root {
     --color-primary: #667eea;
     --color-secondary: #764ba2;
     --color-success: #43e97b;
   }
   ```

2. **Create Component Classes:**
   ```css
   .btn-primary { /* common button styles */ }
   .btn-primary.large { /* size variant */ }
   .btn-primary.disabled { /* state variant */ }
   ```

3. **Organize CSS:**
   - Global styles in `index.css`
   - Component-specific styles in respective CSS files
   - Responsive breakpoints at the end

4. **Performance:**
   - Use `transform` and `opacity` for animations
   - Avoid `width`, `height` changes on hover
   - Use hardware acceleration with `will-change`

---

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

---

**Version:** 2.0
**Last Updated:** 2024
**Maintained By:** Development Team
