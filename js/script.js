
const hour = new Date().getHours();
let greeting;
if (hour < 12) {
    greeting = "Good Morning";
}
else if (hour < 17) {
    greeting = "Good Afternoon";
}
else {
    greeting = "Good Evening";
}
document.getElementById("greeting").textContent = greeting;
// 2. AUTOMATIC YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light Mode";
    }
    else {
        themeBtn.textContent = "Dark Mode";
    }
});
// 4. GENERATE SKILLS USING ARRAY AND LOOP
const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Java",
    "C Programming",
    "Excel",
    "Git"
];
const skillsList = document.getElementById("skillsList");
for (let i = 0; i < skills.length; i++) {
    const skillCard = document.createElement("div");
    skillCard.className = "card";

    skillCard.textContent = skills[i];

    skillsList.appendChild(skillCard);
}
const projects = [
    {
        title: "MediaAlert",
        category: "Java",
        description: "A Java Swing reminder application."
    },
    {
        title: "Study Planner",
        category: "Web",
        description: "A website for organising study activities."
    },
    {
        title: "Portfolio Website",
        category: "Web",
        description: "A personal portfolio using HTML, CSS and JavaScript."
    }

];


const projectsList = document.getElementById("projectsList");


function displayProjects(filter = "All") {

    projectsList.innerHTML = "";

    const filteredProjects = projects.filter(function(project) {

        return filter === "All" ||
               project.category === filter;

    });


    filteredProjects.forEach(function(project) {

        const card = document.createElement("div");

        card.className = "card project-card";


        const title = document.createElement("h3");

        title.textContent = project.title;


        const description = document.createElement("p");

        description.textContent = project.description;


        const link = document.createElement("a");

        link.href = "https://github.com/";

        link.textContent = "View Project";

        link.target = "_blank";

        link.addEventListener("click", function(event) {

            const answer = confirm(
                "Do you want to open this project link?"
            );

            if (!answer) {

                event.preventDefault();

            }

        });


        card.appendChild(title);

        card.appendChild(description);

        card.appendChild(link);


        projectsList.appendChild(card);

    });

}


displayProjects();


// PROJECT FILTER

const filterButtons =
    document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        displayProjects(button.dataset.filter);

    });

});


// 6. BACK TO TOP BUTTON

const backToTop =
    document.getElementById("backToTop");


window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {

        backToTop.classList.add("show");

    }

    else {

        backToTop.classList.remove("show");

    }

});


backToTop.addEventListener("click", function() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// 7. ALERT BOX

window.addEventListener("load", function() {

    alert("Welcome to my Portfolio Website!");

});


// 8. CONTACT FORM VALIDATION

const contactForm =
    document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const message =
        document.getElementById("msg").value.trim();


    const formMsg =
        document.getElementById("formMsg");


    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (name.length < 3) {

        formMsg.textContent =
            "Name must contain at least 3 characters.";

    }

    else if (!emailPattern.test(email)) {

        formMsg.textContent =
            "Please enter a valid email.";

    }

    else if (message.length < 10) {

        formMsg.textContent =
            "Message must contain at least 10 characters.";

    }

    else {

        formMsg.textContent =
            "Thank you! Your form is successfully validated.";

        contactForm.reset();

    }

});