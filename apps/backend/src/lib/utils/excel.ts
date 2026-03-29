import path from 'node:path';
import { read, writeFile, utils as xlsxUtils } from 'xlsx';

export async function parseExcel(file: File) {
  const buffer = await file.arrayBuffer();
  const workbook = read(buffer, { cellDates: true });

  const sheets = Object.values(workbook.Sheets);
  const data = sheets.flatMap((sh) => xlsxUtils.sheet_to_json(sh));

  return data;
}

export type XLSXCol<T extends Record<string, unknown>> = {
  id: keyof T;
  title: string;
};

export function exportXLSX<T extends Record<string, unknown>>(
  data: T[],
  cols: XLSXCol<T>[],
  exportPath?: {
    dir?: string;
    fileName?: string;
  },
) {
  //NOTE: this header maps object property names to columns (e.g., 'empId' → Column A)  });
  const ws = xlsxUtils.json_to_sheet(data, {
    header: cols.map((col) => col.id ?? col.title) as string[],
  });

  //NOTE: Overwrite the header row (A1, B1, C1...) with user-friendly column titles
  xlsxUtils.sheet_add_aoa(ws, [cols.map((col) => col.title ?? col.id)], {
    origin: 'A1',
  });

  const wb = xlsxUtils.book_new();
  xlsxUtils.book_append_sheet(wb, ws, 'Sheet1');

  let filePath: string;

  if (exportPath) {
    filePath = path.resolve(exportPath.dir || process.cwd(), `${exportPath.fileName || crypto.randomUUID()}.xlsx`);
  } else {
    filePath = crypto.randomUUID();
  }

  writeFile(wb, filePath);
}
