declare module "pdf-poppler" {
  export interface ConvertOptions {
    format?: "png" | "jpeg" | "jpg" | "tiff";
    out_dir?: string;
    out_prefix?: string;
    page?: number; // if omitted => all pages
    scale?: number;
    singleFile?: boolean;
  }

  export function convert(pdfFile: string, options: ConvertOptions): Promise<void>;
}
