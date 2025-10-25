function checkForm(){
    var name = document.getElementById("name").value;
    var num = document.getElementById("num").value;
    var aadhar = document.getElementById("aadhar").value;
    var mail = document.getElementById("mail").value;
    var pass = document.getElementById("pass").value;
    if(name==""){
        alert("Enter Name");
    }
    if(num==""){
        alert("Enter Mobile Number");
    }
    if(aadhar==""){
        alert("Enter Govy Aadhar Number");
    }
    if(mail==""){
        alert("Enter Mail-Id");
    }
    if(pass==""){
        alert("Enter Password");
    }
    if(num.length!=10){
        alert("enter valid Mobile number");
    }
    if(pass.length <6){
        alert("Password too Short");
    }
    if(aadhar.length!=12){
        alert("Enter valid aadhar number");
    }
else{
    alert("Registration sucessful!!!!!");
}
}