// scripts/testConvert.ts
import path from "path";
import { convertPDFtoImages } from "../utils/pdfConverter";

const main = async () => {
  const pdfPath = path.join(__dirname, "sample-local-pdf.pdf");
  const outputDir = path.join(__dirname, "output_images");

  try {
    const images = await convertPDFtoImages(pdfPath, outputDir);
    console.log("Conversion terminée ✅");
    console.log("Images générées :", images);
  } catch (err) {
    console.error("Erreur:", err);
  }
};

main();
