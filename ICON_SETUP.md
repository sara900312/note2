# App Icon Setup Guide

To properly build executable files for all platforms, you need to generate platform-specific icon files. 

## Icons Required

### Windows
- `assets/icon.ico` - Windows icon file (256x256 pixels)

### macOS  
- `assets/icon.icns` - macOS icon file

### Linux
- `assets/icon.png` - PNG icon (512x512 pixels recommended)

## How to Generate Icons

### Option 1: Use Online Tools

1. **icon-converter.com** (Recommended for quick setup)
   - Upload the SVG file: `assets/icon.svg`
   - Download as .ico, .icns, and .png formats
   - Place in `assets/` folder

2. **CloudConvert or Similar**
   - Convert SVG to multiple formats at once

### Option 2: Use Command Line Tools

#### Install required tools:
```bash
# macOS - install ImageMagick and iconutil
brew install imagemagick

# Windows - download from https://imagemagick.org
# Or use:
npm install -g icojs

# Linux
sudo apt-get install imagemagick
```

#### Convert SVG to PNG (all platforms):
```bash
# Using ImageMagick
convert -background none -size 512x512 assets/icon.svg assets/icon.png

# Create multiple sizes for Windows .ico
convert assets/icon.svg -define icon:auto-resize=256,128,96,64,48,32,16 assets/icon.ico
```

#### Create macOS .icns (macOS only):
```bash
# First create PNG files of different sizes
for size in 16 32 64 128 256 512; do
  convert assets/icon.svg -resize ${size}x${size} assets/icon_${size}x${size}.png
done

# Then use iconutil to create .icns
iconutil -c icns -o assets/icon.icns assets/icon.iconset/
```

### Option 3: Use Electron Forge Plugin

```bash
npm install --save-dev @electron-forge/plugin-builder-icons
```

## Quick Start for Development

For development testing, you can use a temporary icon:
1. Generate a simple 256x256 PNG from the SVG
2. Electron Builder will warn about missing icons but will still build

## After Setting Up Icons

Once icons are in place:
1. Run `npm run build` to create distribution packages
2. Icons will be automatically embedded in executables

## Icon Dimensions Reference

| Platform | File Format | Minimum Size | Recommended Size |
|----------|-------------|--------------|------------------|
| Windows  | .ico        | 256x256      | 256x256          |
| macOS    | .icns       | 512x512      | 512x512          |
| Linux    | .png        | 256x256      | 512x512          |

---

**Note**: You only need to generate icons once. After that, the build system will automatically use them for all future builds.
