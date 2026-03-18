const path = require("node:path");
const fs = require("node:fs");
const deleteFile = (folder , file) =>{
    const filePath = path.join(__dirname ,"..", folder , file);
    fs.unlink(filePath , err => {
        if(err){
            console.error('Error deleting file:', err);
        }else{
            console.log("file deleted successfully")
        }
    })
}
module.exports = {deleteFile};