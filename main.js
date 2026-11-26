// Simple JavaScript for PLANTOPIA

// Plant information
var plants = {
  aloe: { name: "Aloe Vera", description: "Aloe Vera has thick leaves and is easy to grow at home.", water: "Water when the soil is dry.", light: "Bright light.", image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=500" },
  money: { name: "Money Plant", description: "Money Plant is a common indoor plant.", water: "Water when the top soil feels dry.", light: "Indirect sunlight.", image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=500" },
  snake: { name: "Snake Plant", description: "Snake Plant has upright leaves and needs little care.", water: "Water when the soil is dry.", light: "Low or indirect light.", image: "https://images.unsplash.com/photo-1597055181300-a8b7be6f4c8b?w=500" },
  lily: { name: "Peace Lily", description: "Peace Lily is an indoor plant with green leaves.", water: "Keep the soil slightly moist.", light: "Bright, indirect light.", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500" }
};

// Search plants
var search = document.getElementById("plantSearch");
if (search) {
  search.addEventListener("input", function () {
    var cards = document.getElementsByClassName("plant");
    for (var i = 0; i < cards.length; i++) {
      var name = cards[i].getElementsByTagName("h3")[0].innerText.toLowerCase();
      cards[i].style.display = name.includes(search.value.toLowerCase()) ? "block" : "none";
    }
  });
}

// Show the selected plant
if (document.getElementById("plantName")) {
  var key = new URLSearchParams(window.location.search).get("plant");
  var chosen = plants[key];
  if (chosen) {
    document.getElementById("plantName").innerText = chosen.name;
    document.getElementById("plantDescription").innerText = chosen.description;
    document.getElementById("plantWater").innerText = chosen.water;
    document.getElementById("plantLight").innerText = chosen.light;
    document.getElementById("plantImage").src = chosen.image;

    document.getElementById("addPlant").addEventListener("click", function () {
      var gardenPlants = JSON.parse(localStorage.getItem("gardenPlants")) || [];
      if (!gardenPlants.includes(chosen.name)) {
        gardenPlants.push(chosen.name);
        localStorage.setItem("gardenPlants", JSON.stringify(gardenPlants));
        document.getElementById("message").innerText = "Plant added to your garden!";
      } else {
        document.getElementById("message").innerText = "This plant is already in your garden.";
      }
    });
  }
}

// Show plants saved in My Garden
var garden = document.getElementById("garden");
if (garden) {
  var savedPlants = JSON.parse(localStorage.getItem("gardenPlants")) || [];
  if (savedPlants.length === 0) {
    garden.innerHTML = "<p>Your garden is empty. Add a plant from Explore Plants.</p>";
  } else {
    for (var j = 0; j < savedPlants.length; j++) {
      var item = document.createElement("div");
      item.className = "card";
      item.innerHTML = "<h3>" + savedPlants[j] + "</h3><p>Saved in your garden.</p>";
      garden.appendChild(item);
    }
  }
}

// Save a growth update
var growthForm = document.getElementById("growthForm");
if (growthForm) {
  showUpdates();
  growthForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = document.getElementById("growthPlant").value;
    var note = document.getElementById("growthNote").value;
    var list = JSON.parse(localStorage.getItem("growthList")) || [];
    list.push({ plant: name, note: note });
    localStorage.setItem("growthList", JSON.stringify(list));
    growthForm.reset();
    showUpdates();
  });
}

function showUpdates() {
  var area = document.getElementById("updates");
  if (area) {
    var list = JSON.parse(localStorage.getItem("growthList")) || [];
    area.innerHTML = "";
    if (list.length === 0) area.innerHTML = "<p>No updates added yet.</p>";
    for (var k = 0; k < list.length; k++) {
      var box = document.createElement("div");
      box.className = "card";
      box.innerHTML = "<h3>" + list[k].plant + "</h3><p>" + list[k].note + "</p>";
      area.appendChild(box);
    }
  }
}

// Give a basic plant care suggestion
var doctorForm = document.getElementById("doctorForm");
if (doctorForm) {
  doctorForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var problem = document.getElementById("problem").value;
    var answer = "";
    if (problem === "yellow") answer = "Yellow leaves may happen due to too much water. Check the soil before watering.";
    else if (problem === "dry") answer = "Dry leaves may be caused by low water or strong direct sunlight.";
    else if (problem === "soft") answer = "A soft stem may be a sign of excess water. Check the pot drainage.";
    else answer = "Slow growth may happen due to low light or lack of nutrients.";
    document.getElementById("suggestion").innerText = answer;
  });
}
