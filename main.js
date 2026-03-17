function checkStatus() {
    let age = document.getElementById("age").value;
    let status = document.getElementById("status");

    if (age >= 18) {
       document.getElementById("status").innerHTML = "You are eligible to vote.";
    }
    else if (age >= 18) {
        document.getElementById("status").innerHTML = "You are not eligible to vote.";
    }
    else {
        document.getElementById("status").innerHTML = "You are not eligible to vote.";
    }
}

function checkGrade() {
    let grade = document.getElementById("grade").value;
    let gradestatus = document.getElementById("gradestatus");

    if (grade >= 94 && grade <= 100) {
        window.alert ("Congratulations! You passed the subject with flying colors.");
    }
    else if (grade < 94 && grade >= 87) {
        window.alert ("Above Standard! You passed the subject.");
    }
    else {
        window.alert ("Sorry! You failed the subject.")
    }
}