 import {writeFile,appendFile} from "fs/promises";
// await writeFile("hello.text","JS is easy as per the knowledge");

await appendFile ("hello.text","\nFS is much easy than others 😊");

const content = await readFile("hello.text","utf-8");
console.log(content);

