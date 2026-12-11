
alert("Profile JavaScript is connected!");
const profileForm = document.querySelector("form");

profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const category = document.getElementById("category").value;

    const background = document.getElementById("background").value;

    const goals = document.querySelectorAll(
        'input[name="goals"]:checked'
    );

    const selectedGoals = [];

    goals.forEach(function(goal) {
        selectedGoals.push(goal.value);
    });

    const learnerProfile = {
        category: category,
        background: background,
        goals: selectedGoals
    };

    sessionStorage.setItem(
        "learnerProfile",
        JSON.stringify(learnerProfile)
    );

    window.location.href = "dashboard.html";

});
