# Express

## step
 step1 : create project folder 
 step2 :  create two folder (frontend,backend) in root (lab5)
 step3 : open terminal and reach to backend by

 ```
  cd ..
  cd lab5
  cd backend
  ```
  4. type  `npm init -y`
  5. install nodemon `npm i nodemon -d`
  6. install express  `npm i express`
  7. update backend /package.json
  - change type   `type:"module"`
  - change scrit
  ```
  script:{
    "start": "node app.js",
    "dev": "nodemon prg1.js"
  }
  ```
  8. add `lab5/backend/node_modules` to .gitignore
  9. create `prg1.js` in backend
  10. write the script below to start express server 

  ```
  import express from "express";



const app=express();

app.get("/",(req,res)=>{
    res.send("Hello Express");
    res.send("<h1>Hello Express  </h1>");
});




app.listen(4444,()=> console.log("prg1 is runnit at 4444"));
```
 - in express we can add any static hrml pages with the help of express static method
 - express sport midel ware when we have to execute some funtions before server execution then we use midel ware 
 - app.use alway use to aply midelware

