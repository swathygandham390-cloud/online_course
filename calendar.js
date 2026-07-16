const monthYear = document.getElementById("monthYear");
const calendarDays = document.getElementById("calendarDays");

let currentDate = new Date();


function renderCalendar(){

    calendarDays.innerHTML = "";


    let year = currentDate.getFullYear();
    let month = currentDate.getMonth();


    let monthNames = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ];


    monthYear.innerHTML = monthNames[month] + " " + year;



    let firstDay = new Date(year, month, 1).getDay();


    let totalDays = new Date(year, month + 1, 0).getDate();



    // empty spaces before first date

    for(let i=0;i<firstDay;i++){

        let emptyBox=document.createElement("div");

        calendarDays.appendChild(emptyBox);

    }



    // dates

    for(let day=1; day<=totalDays; day++){


        let dateBox=document.createElement("div");

        dateBox.innerHTML=day;


        let today=new Date();


        if(
            day===today.getDate() &&
            month===today.getMonth() &&
            year===today.getFullYear()
        ){

            dateBox.classList.add("today");

        }



        calendarDays.appendChild(dateBox);

    }

}




document.getElementById("prevBtn").addEventListener("click",()=>{

    currentDate.setMonth(currentDate.getMonth()-1);

    renderCalendar();

});



document.getElementById("nextBtn").addEventListener("click",()=>{

    currentDate.setMonth(currentDate.getMonth()+1);

    renderCalendar();

});



renderCalendar();