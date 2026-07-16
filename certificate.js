/* ==============================
     CERTIFICATE GENERATION
============================== */


const certificateForm = document.getElementById("certificateForm");


certificateForm.addEventListener("submit", function(event){


    event.preventDefault();



    let name = document.getElementById("studentName").value;

    let email = document.getElementById("studentEmail").value;

    let course = document.getElementById("courseName").value;

    let date = document.getElementById("completionDate").value;



    document.getElementById("displayName").innerHTML = name;


    document.getElementById("displayCourse").innerHTML = course;


    document.getElementById("displayDate").innerHTML =
    "Completed On : " + date;



    document.getElementById("certificatePreview").style.display="block";



    alert(
        "Certificate Generated Successfully!\n\n" +
        "Name: " + name +
        "\nCourse: " + course +
        "\nEmail: " + email
    );


});