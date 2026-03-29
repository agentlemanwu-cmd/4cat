---
name:   4cat Company brand-guidelines
description: Applies the 4Cat Company brand colors and typography to any sort of artifact that may benefit from having this specific look-and-feel. Use it when brand colors or style guidelines, visual formatting, or company design standards apply.
license: Complete terms in LICENSE.txt
---

# 4Cat Company Brand Styling

## Overview

To access 4Cat Company's brand identity and style resources, use this skill.

**Keywords**: branding, corporate identity, visual identity, post-processing, styling, brand colors, typography, 4Cat Company, visual formatting, visual design

## Brand Guidelines

### Colors

- **Soft Dark Gray**: `#4A4A4A` - Dark contrast and primary text
- **Warm Off-White**: `#FAFAF8` - Highlighting, Japanese paper feel, and backgrounds
- **Burnt Orange**: `#e76f51` - Primary accent color
- **Coral**: `#f4a261` - Secondary warm accent

### Typography

- **Headers**: Google Font Noto Sans TC (with sans-serif fallback)
- **Body Text**: Google Font Noto Sans TC (with sans-serif fallback)
- **Note**: Fonts should be pre-installed in your environment for best results

## Features

### Smart Font Application

- Applies Google Font Noto Sans TC font to headings (24pt and larger)
- Applies Google Font Noto Sans TC font to body text
- Automatically falls back to sans-serif if custom fonts unavailable
- Preserves readability across all systems

### Text Styling

- Headings (24pt+): Google Font Noto Sans TC font
- Body text: Google Font Noto Sans TC font
- Smart color selection based on background
- Preserves text hierarchy and formatting

### Shape and Accent Colors

- Non-text shapes use accent colors
- Cycles through Burnt Orange, Coral, and Warm Off-White accents
- Maintains visual interest while staying on-brand

## Technical Details

### Font Management

- Uses system-installed Google Font Noto Sans TC fonts when available
- Provides automatic fallback to default sans-serif
- No font installation required - works with existing system fonts
- For best results, pre-install Google Font Noto Sans TC fonts in your environment

### Color Application

- Uses RGB color values for precise brand matching
- Applied via python-pptx's RGBColor class
- Maintains color fidelity across different systems
