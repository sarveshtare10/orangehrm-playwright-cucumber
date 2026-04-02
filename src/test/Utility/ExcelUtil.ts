import * as XLSX from 'xlsx';
import * as path from 'path';
import * as fs from 'fs';

export class ExcelUtil {
    public static getExcelData(fileName: string): any[] {
        // Construct the absolute path to the Excel file inside the resources folder
        const filePath = path.join(__dirname, '..', 'resources', fileName);

        const workbook = XLSX.readFile(filePath);
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        return XLSX.utils.sheet_to_json(worksheet);
    }

    public static writeExcelData(fileName: string, data: any[], sheetName: string = 'Sheet1'): void {
        const outputDir = path.join(__dirname, '..', 'resources', 'testdata');
        const filePath = path.join(outputDir, fileName);

        // Ensure the output directory exists
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }

        const worksheet = XLSX.utils.json_to_sheet(data);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);

        XLSX.writeFile(workbook, filePath);
        console.log(`  -> Data successfully written to ${filePath}`);
    }
}