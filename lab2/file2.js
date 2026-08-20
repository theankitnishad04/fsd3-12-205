import { readFile , appendFile, writeFile } from "fs/promises";

const readData = async(filename) => {
     try{
const data = await readFile(filename, "utf-8");
return content;
     } catch (e) {
        console.log(e.message);
        comsole.log("File not found");
     }finally {
        console.log("Read data finished");
     }
};

const writeData =  async( filename,content)=>{
   
  try {
      await writeFile(filename, content);
  } catch (error) {
    console.log("file not found")
    
  }

};
const appendData = async(filename,content)=>{
    try {
        await appendFile(filename,content);
    } catch (error) {
        console.log(error.message)
        
    }


};

const data = await readData("file1.js");
console.log(data);

// if a function uses await keywords then the function must be async