const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const size = 1024;

// Ensure assets folder exists
const assetsDir = path.join(__dirname, "assets");

if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

const svg = `
<svg
  width="${size}"
  height="${size}"
  viewBox="0 0 1024 1024"
  xmlns="http://www.w3.org/2000/svg"
>
  <defs>
    <radialGradient id="bg" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#7B1900"/>
      <stop offset="100%" stop-color="#3D0900"/>
    </radialGradient>
  </defs>

  <!-- Background -->
  <rect
    width="1024"
    height="1024"
    rx="180"
    fill="url(#bg)"
  />

  <!-- Outer circles -->
  <circle
    cx="512"
    cy="512"
    r="420"
    fill="none"
    stroke="#FFB300"
    stroke-width="3"
    opacity="0.4"
  />

  <circle
    cx="512"
    cy="512"
    r="380"
    fill="none"
    stroke="#FF6F00"
    stroke-width="1.5"
    opacity="0.3"
  />

  <!-- Lotus -->
  <g transform="translate(512,512)">
    
    <!-- Orange petals -->
    <ellipse cx="0" cy="-230" rx="38" ry="88" fill="#FF6F00" opacity="0.9" transform="rotate(0)" />
    <ellipse cx="0" cy="-230" rx="38" ry="88" fill="#FF6F00" opacity="0.9" transform="rotate(45)" />
    <ellipse cx="0" cy="-230" rx="38" ry="88" fill="#FF6F00" opacity="0.9" transform="rotate(90)" />
    <ellipse cx="0" cy="-230" rx="38" ry="88" fill="#FF6F00" opacity="0.9" transform="rotate(135)" />
    <ellipse cx="0" cy="-230" rx="38" ry="88" fill="#FF6F00" opacity="0.9" transform="rotate(180)" />
    <ellipse cx="0" cy="-230" rx="38" ry="88" fill="#FF6F00" opacity="0.9" transform="rotate(225)" />
    <ellipse cx="0" cy="-230" rx="38" ry="88" fill="#FF6F00" opacity="0.9" transform="rotate(270)" />
    <ellipse cx="0" cy="-230" rx="38" ry="88" fill="#FF6F00" opacity="0.9" transform="rotate(315)" />

    <!-- Yellow inner petals -->
    <ellipse cx="0" cy="-230" rx="20" ry="68" fill="#FFCC02" opacity="0.6" transform="rotate(0)" />
    <ellipse cx="0" cy="-230" rx="20" ry="68" fill="#FFCC02" opacity="0.6" transform="rotate(45)" />
    <ellipse cx="0" cy="-230" rx="20" ry="68" fill="#FFCC02" opacity="0.6" transform="rotate(90)" />
    <ellipse cx="0" cy="-230" rx="20" ry="68" fill="#FFCC02" opacity="0.6" transform="rotate(135)" />
    <ellipse cx="0" cy="-230" rx="20" ry="68" fill="#FFCC02" opacity="0.6" transform="rotate(180)" />
    <ellipse cx="0" cy="-230" rx="20" ry="68" fill="#FFCC02" opacity="0.6" transform="rotate(225)" />
    <ellipse cx="0" cy="-230" rx="20" ry="68" fill="#FFCC02" opacity="0.6" transform="rotate(270)" />
    <ellipse cx="0" cy="-230" rx="20" ry="68" fill="#FFCC02" opacity="0.6" transform="rotate(315)" />

    <!-- Center -->
    <circle cx="0" cy="0" r="165" fill="#5C1100" />

    <circle
      cx="0"
      cy="0"
      r="162"
      fill="none"
      stroke="#FFB300"
      stroke-width="3"
      opacity="0.9"
    />

    <!-- Om -->
    <text
      x="0"
      y="70"
      text-anchor="middle"
      font-family="Noto Serif Devanagari, serif"
      font-size="240"
      font-weight="700"
      fill="#FFD700"
    >
      ॐ
    </text>

  </g>

  <!-- Decorative dots -->
  <circle cx="512" cy="88" r="7" fill="#FFD700" opacity="0.7"/>
  <circle cx="512" cy="936" r="7" fill="#FFD700" opacity="0.7"/>
  <circle cx="88" cy="512" r="7" fill="#FFD700" opacity="0.7"/>
  <circle cx="936" cy="512" r="7" fill="#FFD700" opacity="0.7"/>

</svg>
`;

async function generateIcons() {
  try {
    // Main App Icon
    await sharp(Buffer.from(svg))
      .resize(1024, 1024)
      .png()
      .toFile(path.join(assetsDir, "icon.png"));

    console.log("✅ icon.png created");

    // Adaptive Icon
    await sharp(Buffer.from(svg))
      .resize(1024, 1024)
      .png()
      .toFile(path.join(assetsDir, "adaptive-icon.png"));

    console.log("✅ adaptive-icon.png created");

    // Splash Icon
    await sharp(Buffer.from(svg))
      .resize(1024, 1024)
      .png()
      .toFile(path.join(assetsDir, "splash-icon.png"));

    console.log("✅ splash-icon.png created");

    // Web Favicon
    await sharp(Buffer.from(svg))
      .resize(64, 64)
      .png()
      .toFile(path.join(assetsDir, "favicon.png"));

    console.log("✅ favicon.png created");

    console.log("🎉 All icons generated successfully!");
  } catch (err) {
    console.error("❌ Error generating icons:", err);
  }
}

generateIcons();