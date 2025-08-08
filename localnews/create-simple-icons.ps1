# PowerShell script to create simple placeholder icons
# This creates basic colored squares as placeholders

$iconSizes = @(72, 96, 128, 144, 152, 192, 384, 512)

# Create icons directory if it doesn't exist
if (!(Test-Path "icons")) {
    New-Item -ItemType Directory -Name "icons"
    Write-Host "✅ Created icons directory"
}

# Create a simple HTML file to generate icons
$htmlContent = @"
<!DOCTYPE html>
<html>
<head>
    <title>Icon Generator</title>
</head>
<body>
    <h1>PWA Icon Generator</h1>
    <p>Right-click on each icon and save as PNG file in the icons folder:</p>
    <div id="icons"></div>
    
    <script>
        const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
        const container = document.getElementById('icons');
        
        sizes.forEach(size => {
            const canvas = document.createElement('canvas');
            canvas.width = size;
            canvas.height = size;
            canvas.style.border = '1px solid #ccc';
            canvas.style.margin = '10px';
            
            const ctx = canvas.getContext('2d');
            
            // Create gradient background
            const gradient = ctx.createLinearGradient(0, 0, size, size);
            gradient.addColorStop(0, '#667eea');
            gradient.addColorStop(1, '#764ba2');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, size, size);
            
            // Add text
            ctx.fillStyle = 'white';
            ctx.font = `bold ${size * 0.15}px Arial`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('LN', size / 2, size / 2);
            
            // Add size label
            const label = document.createElement('div');
            label.textContent = `icon-${size}x${size}.png`;
            label.style.textAlign = 'center';
            label.style.fontWeight = 'bold';
            
            const wrapper = document.createElement('div');
            wrapper.style.display = 'inline-block';
            wrapper.style.margin = '10px';
            wrapper.appendChild(canvas);
            wrapper.appendChild(label);
            
            container.appendChild(wrapper);
        });
    </script>
</body>
</html>
"@

# Save the HTML file
$htmlContent | Out-File -FilePath "icon-generator.html" -Encoding UTF8

Write-Host "✅ Created icon generator HTML file"
Write-Host "🌐 Opening icon generator in browser..."
Start-Process "http://localhost:8000/icon-generator.html"

Write-Host ""
Write-Host "📋 Instructions:"
Write-Host "1. Right-click on each icon in the browser"
Write-Host "2. Select 'Save image as...'"
Write-Host "3. Save with the filename shown (e.g., icon-192x192.png)"
Write-Host "4. Save all files in the 'icons' folder"
Write-Host ""
Write-Host "🎯 Required files:"
$iconSizes | ForEach-Object { Write-Host "   - icon-${_}x${_}.png" }
