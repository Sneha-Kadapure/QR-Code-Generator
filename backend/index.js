// import inquirer from "inquirer";
// import qr from "qr-image";
// import fs from "fs";

// inquirer
// .prompt([
//     {message: "Type in your URL: ",
//     name: "URL"
//     },
// ])
// .then((answer)=>{
//     const url = answer.URL;
//     var qr_svg = qr.image(url, {type: 'png'});
//     // Remove "https://" and replace slashes/invalid characters with underscores
//     const safeFilename = url.replace(/^https?:\/\//, '').replace(/[^a-z0-9]/gi, '_');

//     qr_svg.pipe(fs.createWriteStream(`${safeFilename}.png`));

//     fs.writeFile(`${safeFilename}.txt`, url, (err)=>{
//         if(err) throw err;
//         console.log("The file has been saved");
//     });
// })
// .catch((error)=>{
//     if(error.isTtyError){
//         console.log("Could'n be rendered in the current environment")
//     }else{
//         console.log("Somehting went wrong😵‍💫")
//     }
// })

