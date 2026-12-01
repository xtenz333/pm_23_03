var skillProgressBars = document.querySelectorAll(".skill__progress");

for (var i = 0; i < skillProgressBars.length; i++) {
    var skillLevel = parseFloat(skillProgressBars[i].style.getPropertyValue("--skill-level"));

    if (isFinite(skillLevel)) {
        skillProgressBars[i].setAttribute("aria-valuenow", skillLevel);
    }
}
