const sharp = require('sharp');
const toIco = require('to-ico');
const fs = require('fs');
const path = require('path');

const assetsDir = path.join(__dirname, '../assets');
const svgPath = path.join(assetsDir, 'icon.svg');

async function convert() {
  try {
    // Read SVG
    const svgBuffer = fs.readFileSync(svgPath);

    // Convert to PNG (256x256)
    await sharp(svgBuffer)
      .resize(256, 256)
      .png()
      .toFile(path.join(assetsDir, 'icon.png'));
    console.log('Created icon.png (256x256)');

    // Create smaller versions for tray
    await sharp(svgBuffer)
      .resize(16, 16)
      .png()
      .toFile(path.join(assetsDir, 'tray-icon.png'));
    console.log('Created tray-icon.png (16x16)');

    // Create multiple sizes for ICO
    const sizes = [16, 32, 48, 64, 128, 256];
    const pngBuffers = await Promise.all(
      sizes.map(size =>
        sharp(svgBuffer)
          .resize(size, size)
          .png()
          .toBuffer()
      )
    );

    // Convert to ICO
    const icoBuffer = await toIco(pngBuffers);
    fs.writeFileSync(path.join(assetsDir, 'icon.ico'), icoBuffer);
    console.log('Created icon.ico (multi-size)');

    console.log('Icon conversion complete!');
  } catch (error) {
    console.error('Error converting icon:', error);
  }
}

convert();
