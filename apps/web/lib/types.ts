export type ConversionResult = {
  filename: string;
  extension: string;
  markdown: string;
  warnings: string[];
  content_type: string | null;
};

export type RecentConversion = {
  id: string;
  filename: string;
  extension: string;
  markdown: string;
  createdAt: string;
};
