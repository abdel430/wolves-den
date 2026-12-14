// Javascript feature that is going to reveal the scouting report for each individual player
function toggleReport(button) {

    // card for the clicked button
    let card = button.parentElement;

    // the hidden scouting report
    let report = card.querySelector(".player-details");


    // The main feature that makes this work. Logic reminder: The text is going to already be on the page, this just hides it.
    report.classList.toggle("hidden");

    // How the button gets updated to match what the user is doing
    if (report.classList.contains("hidden")) {
        button.textContent = "Show more";
    } else {
        button.textContent = "Show less";
    }
}