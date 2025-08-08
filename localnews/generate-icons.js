const fs = require('fs');
const { createCanvas } = require('canvas');

// Icon sizes required for PWA
const iconSizes = [72, 96, 128, 144, 152, 192, 384, 512];

function generateIcon(size) {
    const canvas = createCanvas(size, size);
    const ctx = canvas.getContext('2d');
    
    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, size, size);
    gradient.addColorStop(0, '#667eea');
    gradient.addColorStop(1, '#764ba2');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    
    // Add decorative elements
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.beginPath();
    ctx.arc(size * 0.3, size * 0.3, size * 0.1, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(size * 0.7, size * 0.7, size * 0.15, 0, Math.PI * 2);
    ctx.fill();
    
    // Add text
    ctx.fillStyle = 'white';
    ctx.font = `bold ${size * 0.15}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('LN', size / 2, size / 2);
    
    return canvas.toBuffer('image/png');
}

// Ensure icons directory exists
if (!fs.existsSync('icons')) {
    fs.mkdirSync('icons');
}

// Generate all icons
iconSizes.forEach(size => {
    const iconBuffer = generateIcon(size);
    const filename = `icons/icon-${size}x${size}.png`;
    fs.writeFileSync(filename, iconBuffer);
    console.log(`✅ Generated: ${filename}`);
});

console.log('\n🎉 All PWA icons generated successfully!');
console.log('📱 Your PWA is now ready for installation.');
