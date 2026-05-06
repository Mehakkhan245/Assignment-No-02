// Ans No: 01
var studentName = "Ali";
var rollNo = 101;
// Marks
var math = 85;
var physics = 78;
var chemistry = 88;
// Total
var total = math + physics + chemistry;
// Percentage
var percentage = (total / 300) * 100;
// Grade
var grade;
if (percentage >= 80) {
    grade = "A+";
} else if (percentage >= 70) {
    grade = "A";
} else if (percentage >= 60) {
    grade = "B";
} else if (percentage >= 50) {
    grade = "C";
} else {
    grade = "Fail";
}
// Output
document.write(
    "<p><b>Name:</b> " + studentName + "</p>" +
    "<p><b>Roll No:</b> " + rollNo + "</p>" +
    "<p><b>Math:</b> " + math + "</p>" +
    "<p><b>Physics:</b> " + physics + "</p>" +
    "<p><b>Chemistry:</b> " + chemistry + "</p>" +
    "<p><b>Total:</b> " + total + " / 300</p>" +
    "<p><b>Percentage:</b> " + percentage.toFixed(2) + "%</p>" +
    "<p><b>Grade:</b> " + grade + "</p>"
);
// Ans No:02
function myFun(arr, fun, start) {
    var result;
    var i = 0;
    if (start !== undefined) {
        result = start;
    } else {
        result = arr[0];
        i = 1;
    }
    // loop
    for (i; i < arr.length; i++) {
        result = fun(result, arr[i]);
    }
    return result;
}
// array
var arr = [1, 2, 3, 4];
// sum
var sum = myFun(arr, function(x, y) {
    return x + y;
}, 0);
// multiply
var mul = myFun(arr, function(x, y) {
    return x * y;
}, 1);
// output
document.write("<p>Array: [1,2,3,4]</p>");
document.write("<p>Sum: " + sum + "</p>");
document.write("<p>Multiply: " + mul + "</p>");
// Ans No: 03
var arr = [1, 2, 3, 4, 5];
var i = 0;
var j = arr.length - 1;
while (i < j) {
    var temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
    i++;
    j--;
}
// output
document.write("<p>Reversed Array: " + arr + "</p>");
// Ans No: 04
var list1 = [1, 2, 3];
var list2 = [4, 5, 6];
var result = [];
// copy first list
for (var i = 0; i < list1.length; i++) {
    result[result.length] = list1[i];
}
// copy second list
for (var j = 0; j < list2.length; j++) {
    result[result.length] = list2[j];
}
// output
document.write("<p>List 1: " + list1 + "</p>");
document.write("<p>List 2: " + list2 + "</p>");
document.write("<p>Final List: " + result + "</p>");
// Ans No: 05
var text = "hello world";
var word1 = "";
var word2 = "";
for (var i = 0; text[i] != " "; i++) {
    word1 = word1 + text[i];
}
for (var j = word1.length + 1; j < text.length; j++) {
    word2 = word2 + text[j];
}
// output
document.write("<p>Input: " + text + "</p>");
document.write("<p>Output: " + word2 + " " + word1 + "</p>");
// Ans No: 06
console.log(a);
var a = 10;
let b = 20;
const c = 30;
hello();
function hello() {
    console.log("Hello");
}
// Ans No: 07
var username = "admin";
var password = "1234";
checkLogin();
function checkLogin() {
    if (username == "admin" && password == "1234") {
        console.log("Login Success");
    } else {
        console.log("Login Failed");
    }
}
console.log(user);
var user = "Ali";
// Ans No: 08
function welcomeEmail(name) {
    var email =
        "Subject: Welcome<br>" +
        "Hello " + name + ",<br><br>" +
        "Welcome to our platform!<br>" +
        "We are happy to have you.<br><br>" +
        "Thanks.";
    return email;
}
function orderEmail(name, orderId) {
    var email =
        "Subject: Order Confirmation<br>" +
        "Hello " + name + ",<br><br>" +
        "Your order has been confirmed.<br>" +
        "Order ID: " + orderId + "<br><br>" +
        "Thank you for shopping with us.";

    return email;
}
// output
document.write(welcomeEmail("Ali"));
document.write("<br><br>");
document.write(orderEmail("Ali", 12345));
// Ans No: 09
 function getMessage(i) {
    return "User number is " + i;
}
for (var i = 1; i <= 100000; i++) {
    console.log(getMessage(i));
}