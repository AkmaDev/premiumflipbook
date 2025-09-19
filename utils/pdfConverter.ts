// utils/pdfConverter.ts
import pdfPoppler, { ConvertOptions } from "pdf-poppler";
import fs from "fs";
import path from "path";

/**
 * Convertit un PDF en images PNG avec pdf-poppler
 * @param pdfPath chemin complet du PDF
 * @param outputDir dossier de sortie
 * @returns la liste des fichiers images générés
 */
export const convertPDFtoImages = async (
  pdfPath: string,
  outputDir: string
): Promise<string[]> => {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outPrefix = path.basename(pdfPath, path.extname(pdfPath));

  const options: ConvertOptions = {
    format: "png",
    out_dir: outputDir,
    out_prefix: outPrefix,
  };

  try {
    await pdfPoppler.convert(pdfPath, options);

    // récupérer tous les fichiers générés
    const files = fs
      .readdirSync(outputDir)
      .filter((file) => file.startsWith(outPrefix) && file.endsWith(".png"))
      .map((file) => path.join(outputDir, file));

    return files;
  } catch (error: unknown) {
    if (error instanceof Error) {
      throw new Error(`Erreur conversion PDF: ${error.message}`);
    }
    throw new Error("Erreur inconnue pendant la conversion PDF");
  }
};
