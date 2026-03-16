// Question 1 //

const PathModule= require('path');

function CurrentFilePathAndDirectory(){
  console.log("File: "+__filename+" Dir: "+__dirname);
}
CurrentFilePathAndDirectory();

// Question 2 //

function FileName(path){
  console.log(PathModule.basename(path));
}
FileName('C:/Users/admin/Desktop/Assignments/AssignmentTwo/AllQuestions.js');

// Question 3 //

function BuildPath(path){
  console.log(PathModule.format(path));
}
BuildPath({ dir: "/folder", name: "app", ext: ".js"});

// Question 4 //

function FileExt(path){
  console.log(PathModule.extname(path));
}
FileExt('C:/Users/admin/Desktop/Assignments/AssignmentTwo/AllQuestions.js');

// Question 5 //

function FileParse(path){
  const ParsedPath=PathModule.parse(path);
  console.log("Name: "+ ParsedPath.name + " Extension: "+ParsedPath.ext );
}
FileParse('C:/Users/admin/Desktop/Assignments/AssignmentTwo/AllQuestions.js');

// Question 6 //

function CheckIfAbsolute(path){
  console.log(PathModule.isAbsolute(path));
}
CheckIfAbsolute('C:/Users/admin/Desktop/Assignments/AssignmentTwo/AllQuestions.js');

// Question 7 //

function PathJoin(...path){
  console.log(PathModule.join(...path));
}
PathJoin("users", "desktop");

// Question 8 //

function ResolvePath(path){
  console.log(PathModule.resolve(path));
}
ResolvePath("index.js");

// Question 9 //

function TwoPathJoin(pathone, pathtwo){
  console.log(PathModule.join(pathone,pathtwo));
}
TwoPathJoin('C:/Users/admin/Desktop/Assignments/AssignmentTwo/AllQuestions.js', 'C:/Users/admin/Desktop/Assignments/AssignmentOne/AllQuestions.js');

// Question 10 //

const FileModule= require('fs');
const { log } = require('console');

function DeleteFile(file){
  FileModule.unlink(file, (err) => {
     if (err){
      console.log(err);    
     }
     else{
      console.log("The file" + file+ "is deleted");
     }
  });
}
DeleteFile("txt");

// Question 11 //

// function CreateFolder(path) {
  // FileModule.mkdirSync(path); 
  //  console.log("Success");  
// };

// CreateFolder('C:/Users/admin/Desktop/Assignments/AssignmentTwo/NewFolder');  //

// I put Question 11 as a comment as it stops running the rest when the error shows that the folder is already there. 

// Question 12 //

const EventModule= require("events");
const Event = new EventModule();

function WelcomeMessageEvent(){ 
  Event.on("Message", () =>
     {
      console.log("Welcome Event triggered");      
     }       
  );  
  Event.emit("Message");
}

WelcomeMessageEvent();

// Question 13 //

Event.on("Login", (UserName, Password) =>
   {
     console.log("User Logged In: "+ UserName);      
   }       
 );  
Event.emit("Login", "Ahmed", 123);

// Question 14 //

console.log(FileModule.readFileSync("TextFile","utf-8"));

// Question 15 //

FileModule.writeFileSync("C:/Users/admin/Desktop/Assignments/AssignmentTwo/TextFile", "Hi there my name is Fatma");


// Question 16 //

const DirectoryChecked= "C:/Users/admin/Desktop/Assignments/AssignmentTwo";
if(FileModule.existsSync(DirectoryChecked)){
 console.log("Does exist");
}
else{
  console.log("Doesnot exist");
}

// Question 17 //

const OperatingSystemModule= require("os");

function SystemInformtaion(){
   console.log("Platfom: "+ OperatingSystemModule.platform + " Arch: "+ OperatingSystemModule.arch);
};

SystemInformtaion();








