# 🖼️ IMAGE OPTIMIZATION SCRIPT
# Performance optimization for React Portfolio images

# This script helps optimize images for maximum performance
# Based on Lighthouse audit recommendations

# ==========================================
# MAIN IMAGE OPTIMIZATION
# ==========================================

# Primary issue: img1-Copy.png (551.8 KiB → optimize to ~50 KiB)
# Current: 663x664 displayed as 120x136

# Step 1: Resize to display dimensions
# Use online tools or local software:
# - Photoshop, GIMP, or online tools like TinyPNG
# - Resize to 120x136 (exact display size)
# - Export as WebP format for 80-90% size reduction

# Step 2: Create responsive versions
# - 120x136 for mobile/tablet
# - 240x272 for high-DPI displays (2x)

# Expected file sizes after optimization:
# - img1-Copy-120w.webp: ~15-25 KiB (vs 551.8 KiB)
# - img1-Copy-240w.webp: ~35-50 KiB (for retina displays)

# ==========================================
# PEXELS IMAGES OPTIMIZATION
# ==========================================

# Current Pexels URLs are requesting larger sizes than needed
# Update these URLs in your components:

# BEFORE:
# https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?w=100&h=100&fit=crop&crop=face
# Size: 6.3 KiB, displayed as 48x48

# AFTER:
# https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?w=48&h=48&fit=crop&crop=face&format=webp
# Expected size: ~2-3 KiB

# ==========================================
# IMPLEMENTATION STEPS
# ==========================================

# 1. OPTIMIZE MAIN PROFILE IMAGE
# --------------------------------
# File: src/assets/img/img1-Copy.png
# Action: Resize and convert to WebP
# Target: 120x136 → ~20 KiB (vs current 551.8 KiB)

# Tools you can use:
# - Online: squoosh.app, tinypng.com, cloudinary.com
# - Local: Photoshop, GIMP, ImageOptim (Mac), OptiPNG

# 2. UPDATE IMAGE REFERENCES IN CODE
# -----------------------------------
# Find and replace in your React components:

# Search for: img1-Copy.png
# Replace with responsive image component

# 3. CREATE RESPONSIVE IMAGE COMPONENT
# ------------------------------------
# Create src/components/OptimizedImage.tsx

# 4. UPDATE PEXELS URLS
# ----------------------
# Search for: images.pexels.com URLs
# Update with correct dimensions and WebP format

# ==========================================
# AUTOMATED OPTIMIZATION (Optional)
# ==========================================

# If you want to automate this process:
# npm install --save-dev vite-plugin-imagemin
# npm install --save-dev imagemin-webp
# npm install --save-dev imagemin-mozjpeg
# npm install --save-dev imagemin-pngquant

# Then update vite.config.ts with image optimization plugin

# ==========================================
# PERFORMANCE IMPACT
# ==========================================

# Expected improvements after optimization:
# - Main image: 551.8 KiB → ~20 KiB (96% reduction)
# - Pexels images: 39.9 KiB → ~15 KiB (62% reduction)
# - Total savings: ~570 KiB
# - LCP improvement: ~1-2 seconds faster
# - Overall Lighthouse score: +15-25 points

# ==========================================
# VALIDATION
# ==========================================

# After implementing optimizations:
# 1. Run Lighthouse audit again
# 2. Check Network panel in Chrome DevTools
# 3. Verify image sizes in browser
# 4. Test on slow 3G connection

# Target metrics:
# - Total image transfer: <100 KiB
# - LCP improvement: >1 second
# - Performance score: >85

echo "Image optimization guide created!"
echo "Next steps:"
echo "1. Optimize img1-Copy.png to 120x136 WebP"
echo "2. Update Pexels URLs with correct dimensions"
echo "3. Implement responsive images"
echo "4. Run new Lighthouse audit"