/* ==============================
        MOBILE MENU
============================== */


const menuIcon = document.querySelector(".menu-icon");

const navMenu = document.querySelector("#navMenu");


if(menuIcon && navMenu){


    menuIcon.addEventListener("click",()=>{


        navMenu.classList.toggle("active");


    });


}





/* ==============================
      CLOSE MOBILE MENU
============================== */


document.querySelectorAll("#navMenu a").forEach(link=>{


    link.addEventListener("click",()=>{


        if(navMenu){


            navMenu.classList.remove("active");


        }


    });


});







/* ==============================
      FORM SUBMISSIONS
============================== */


document.querySelectorAll("form").forEach(form=>{


    form.addEventListener("submit",(e)=>{


        e.preventDefault();


        alert("Data submitted successfully!");


        form.reset();


    });


});








/* ==============================
      COURSE BUTTONS
============================== */


document.querySelectorAll(".course-card button").forEach(btn=>{


    btn.addEventListener("click",()=>{


        alert("Opening Course Details");


    });


});








/* ==============================
      LESSON BUTTONS
============================== */


document.querySelectorAll(".lesson-card button").forEach(btn=>{


    btn.addEventListener("click",()=>{


        alert("Starting Video Lesson");


    });


});








/* ==============================
      REPORT DOWNLOAD
============================== */


const downloadBtn = document.querySelector(".download-btn");


if(downloadBtn){


    downloadBtn.addEventListener("click",()=>{


        alert("Report Download Started");


    });


}