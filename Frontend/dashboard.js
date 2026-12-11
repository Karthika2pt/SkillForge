const savedProfile = sessionStorage.getItem("learnerProfile");

if (savedProfile) {
    const learnerProfile = JSON.parse(savedProfile);

    document.getElementById("learner-category").textContent =
        "Learner category: " + learnerProfile.category;

    document.getElementById("learner-background").textContent =
        "Background: " + learnerProfile.background;

    const goalsList = document.getElementById("learner-goals");

    learnerProfile.goals.forEach(function(goal) {
        const listItem = document.createElement("li");

        listItem.textContent = goal;

        goalsList.appendChild(listItem);
    });

} else {
    document.getElementById("learner-category").textContent =
        "No learner profile found. Please complete profile setup.";
}