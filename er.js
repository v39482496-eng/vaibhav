/* =========================
   FocusOS AI Pro - Weekly Planner
   ========================= */

// Save planner
function savePlanner() {

    const planner = {
        monday: document.getElementById("monday")?.value || "",
        tuesday: document.getElementById("tuesday")?.value || "",
        wednesday: document.getElementById("wednesday")?.value || "",
        thursday: document.getElementById("thursday")?.value || "",
        friday: document.getElementById("friday")?.value || "",
        saturday: document.getElementById("saturday")?.value || "",
        sunday: document.getElementById("sunday")?.value || ""
    };

    localStorage.setItem("focusos_planner", JSON.stringify(planner));

    alert("Planner Saved ✅");

}

// Load planner
function loadPlanner() {

    const data = localStorage.getItem("focusos_planner");

    if (!data) return;

    const planner = JSON.parse(data);

    if (document.getElementById("monday")) {
        document.getElementById("monday").value = planner.monday;
        document.getElementById("tuesday").value = planner.tuesday;
        document.getElementById("wednesday").value = planner.wednesday;
        document.getElementById("thursday").value = planner.thursday;
        document.getElementById("friday").value = planner.friday;
        document.getElementById("saturday").value = planner.saturday;
        document.getElementById("sunday").value = planner.sunday;
    }

}

// Init
document.addEventListener("DOMContentLoaded", () => {
    loadPlanner();
});


