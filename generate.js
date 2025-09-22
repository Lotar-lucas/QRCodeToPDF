const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

const links = [];

const outputDir = path.join(__dirname, 'qrcode_imgs');
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);

async function generateQRImage(link) {
    try {

        const fileNameBase = link.split("/").pop().replace(".pdf", "");
        const imgPath = path.join(outputDir, `${fileNameBase}_qrcode.png`);

        await QRCode.toFile(imgPath, link, { width: 1000 });
        console.log(`Imagem criada: ${imgPath}`);
    } catch (err) {
        console.error("Erro ao gerar QR Image:", err);
    }
}

async function main() {
    for (const link of links) {
        await generateQRImage(link);
    }
}

main();
