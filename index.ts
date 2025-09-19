import pdfPoppler from "pdf-poppler";
import fs from "fs";
import path from "path";

const pdfPath = "sample-local-pdf.pdf"

const outputDir = "output_images"

// create the dir if it doesn't exist

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}


// method to actually export pdf to image

const converPDFtoImages = async (pdfPath: string, outputDir: string) => {
  const options = {
    format: "png" as const,
    out_dir: outputDir,
    out_prefix:path.basename(pdfPath, path.extname(pdfPath)),
  }

  // export the pdf pages to png images

  try {
    await pdfPoppler.convert(pdfPath, options);
    console.log("PDF converted to images successfully.");
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.log("Conversion error:", error.message);
    } else {
      console.log("Unknown conversion error:", error);
    }
  }
}

const main = async () => {
  await converPDFtoImages(pdfPath, outputDir)
}

main()