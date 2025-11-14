# 🎨 Letter Glitch Effect Settings

## 📍 Location
**File:** `client/src/components/LetterGlitch.jsx`  
**Lines:** Look for the section marked with `🎨 CUSTOMIZATION SETTINGS`

## ⚙️ Available Settings

### 1. **Letter Visibility**
```javascript
const letterOpacityDark = 0.15   // Dark mode (0.0 - 1.0)
const letterOpacityLight = 0.10  // Light mode (0.0 - 1.0)
```
- **Higher** = More visible letters
- **Lower** = More subtle letters
- **Current:** 0.15 (dark) / 0.10 (light)
- **Recommended range:** 0.05 - 0.25

### 2. **Trail Fade Speed** ⭐ MOST IMPORTANT FOR FIXING BUILDUP
```javascript
const trailFade = 0.1
```
- **Lower** (e.g., 0.05) = Faster fade, NO buildup, shorter trails
- **Higher** (e.g., 0.2) = Slower fade, MORE buildup, longer trails
- **Current:** 0.1 (good balance)
- **Recommended:** 0.08 - 0.15

**This is the key setting to prevent buildup!** If letters overlap too much, DECREASE this number.

### 3. **Font Size**
```javascript
const fontSize = 16
```
- Size of letters in pixels
- **Current:** 16px
- **Recommended range:** 12 - 20

### 4. **Animation Speed**
```javascript
const animationSpeed = 50
```
- Time between frames in milliseconds
- **Lower** = Faster falling
- **Higher** = Slower falling
- **Current:** 50ms
- **Recommended range:** 30 - 100

### 5. **Characters Used**
```javascript
const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()'.split('')
```
You can customize which characters appear!

## 🛠️ Quick Fixes

### Problem: Letters are building up / overlapping
**Solution:** Decrease `trailFade`
```javascript
const trailFade = 0.08  // Try this
```

### Problem: Effect is too visible / distracting
**Solution:** Decrease letter opacity
```javascript
const letterOpacityDark = 0.08
const letterOpacityLight = 0.05
```

### Problem: Effect is too subtle / barely visible
**Solution:** Increase letter opacity
```javascript
const letterOpacityDark = 0.25
const letterOpacityLight = 0.15
```

### Problem: Letters fall too fast
**Solution:** Increase animation speed
```javascript
const animationSpeed = 80
```

### Problem: Letters fall too slow
**Solution:** Decrease animation speed
```javascript
const animationSpeed = 30
```

## 💡 Recommended Presets

### Subtle Background (No Buildup)
```javascript
const letterOpacityDark = 0.10
const letterOpacityLight = 0.08
const trailFade = 0.12
const animationSpeed = 50
```

### Noticeable Effect (Balanced)
```javascript
const letterOpacityDark = 0.15
const letterOpacityLight = 0.10
const trailFade = 0.10
const animationSpeed = 50
```

### Bold Matrix Style (More Visible)
```javascript
const letterOpacityDark = 0.25
const letterOpacityLight = 0.15
const trailFade = 0.08
const animationSpeed = 40
```

## 🚀 How to Apply Changes

After editing the settings:

```bash
# Rebuild the client
docker-compose up --build
```

Or for faster development (if using dev mode):
```bash
cd client
npm run dev
# Changes will hot-reload automatically
```

---

**Current issue fixed:** Set `trailFade = 0.1` which should prevent buildup while keeping visible trails!
