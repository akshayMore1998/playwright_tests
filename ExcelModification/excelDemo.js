import Exceljs from 'exceljs';
const workbook = new Exceljs.Workbook();

async function writeExcelTest(searchText,replaceText,change,filePath) {
   
    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.getWorksheet('Sheet1');
    const output=await  readExcel(worksheet,searchText);

    if (output.row === -1 || output.column === -1) {
        throw new Error(`Text "${searchText}" not found in sheet`);
    }
    

    const cell=worksheet.getCell(output.row,output.column+change.colChange)
    // console.log(cell.value())
    cell.value=replaceText;

    await workbook.xlsx.writeFile(filePath)

}

async function readExcel(worksheet,searchText) {
    
     let output={row:-1,column:-1}

    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            if(cell.value===searchText){
                output.row=rowNumber;
                output.column=colNumber;
                console.log(rowNumber,+" "+colNumber)
            }
        });
    });
    return output;
}

writeExcelTest("Mango","350",{rowChange:0,colChange:2},"C:/Users/DELL/Downloads/download.xlsx")




