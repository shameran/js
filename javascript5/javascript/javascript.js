function myFunction() {
var fname = document.getElementById("fname").value;
var lname = document.getElementById("lname").value;
var age = document.getElementById("age").value;
 document.getElementById("demo").innerHTML = "<p>Mitt namn är " + fname + " " + lname + " och jag är " + age + " år gammal</p>";
}