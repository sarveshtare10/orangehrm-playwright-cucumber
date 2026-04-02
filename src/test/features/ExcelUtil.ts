import * as XLSX from 'xlsx';
import * as path from 'path';

export class ExcelUtil {
    public static getExcelData(fileName: string): any[] {
        // Construct the absolute path to the Excel file inside the resources folder
        const filePath = path.join(__dirname, '..', 'resources', fileName);

        const workbook = XLSX.readFile(filePath);
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        return XLSX.utils.sheet_to_json(worksheet);
    }
}