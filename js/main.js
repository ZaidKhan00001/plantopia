
// PLANTOPIA - simple JavaScript functions for the website

function plantCard(plant) {
  return `<div class="col-6 col-md-4 col-lg-2">
    <div class="plant-card">
      <img src="${plant.image}" alt="${plant.name}">
      <div class="card-body">
        <h6 class="fw-bold">${plant.name}</h6>
        <p class="small-muted">${plant.description}</p>
        <a class="btn btn-outline-plant btn-sm w-100" href="plant-details.html?plant=${encodeURIComponent(plant.name)}">View Guide</a>
      </div>
    </div></div>`;
}

function showPopularPlants() {
  const area = document.getElementById("popularPlants");
  if (!area) return;
  area.innerHTML = plants.slice(0, 6).map(plantCard).join("");
}

function searchFromHome() {
  const value = document.getElementById("homeSearch").value.trim();
  if (value) window.location.href = "explore.html?search=" + encodeURIComponent(value);
  else window.location.href = "explore.html";
}

function renderPlants() {
  const area = document.getElementById("plantList");
  if (!area) return;
  const search = document.getElementById("plantSearch").value.toLowerCase();
  const category = document.getElementById("categoryFilter").value;
  const filtered = plants.filter(p =>
    p.name.toLowerCase().includes(search) &&
    (category === "All" || p.category === category)
  );
  area.innerHTML = filtered.length ? filtered.map(plantCard).join("") : "<p>No plants found. Try another search.</p>";
}

function setCategory(category) {
  document.getElementById("categoryFilter").value = category;
  renderPlants();
}

function showPlantDetails() {
  const area = document.getElementById("plantDetails");
  if (!area) return;
  const name = new URLSearchParams(window.location.search).get("plant") || "Money Plant";
  const plant = plants.find(p => p.name.toLowerCase() === name.toLowerCase()) || plants[0];
  area.innerHTML = `<div class="row g-4">
    <div class="col-md-6"><img class="plant-photo" src="${plant.image}" alt="${plant.name}"></div>
    <div class="col-md-6"><h2>${plant.name}</h2><p><i>Scientific name: ${plant.scientific}</i></p>
    <p>${plant.description}</p><div class="soft-panel">
    <p><b>Category:</b> ${plant.category}</p><p><b>Difficulty:</b> ${plant.difficulty}</p>
    <p><b>Sunlight:</b> ${plant.sunlight}</p><p><b>Watering:</b> ${plant.water}</p><p><b>Soil:</b> ${plant.soil}</p>
    <button class="btn btn-plant" onclick="addPlantByName('${plant.name}')">Add to My Garden</button>
    </div></div></div>
    <div class="row g-4 mt-2"><div class="col-md-6"><h4>Description and Care</h4><p>Observe your plant regularly and adjust its care based on the season and growing conditions.</p><ul><li>Provide suitable light.</li><li>Check soil moisture before watering.</li><li>Use a pot with drainage holes.</li><li>Remove dead leaves when needed.</li></ul></div>
    <div class="col-md-6"><div class="soft-panel"><h4>Your Plant Care Checklist</h4>
    ${["Check watering","Provide suitable sunlight","Check soil","Fertilize when needed","Remove dead leaves","Check if repotting is needed"].map(x=>`<div class="check-row"><label><input type="checkbox" class="care-check"> ${x}</label></div>`).join("")}
    </div></div></div>`;
}

const growthData = [
 ["Day 1","🌰","Planting Stage","Plant the seed at the recommended depth and water gently."],
 ["Day 3","🌱","Initial Development","Keep the growing medium lightly moist and provide suitable conditions."],
 ["Day 7","🌿","Early Growth","Look for early shoots and avoid disturbing the roots."],
 ["Day 15","🪴","Growing Stage","Check light, moisture and signs of healthy new leaves."],
 ["Day 30","🌳","Established Plant","Continue regular care and check whether nutrients are needed."],
 ["Day 60","🌼","Mature Growth","Observe mature growth and maintain a consistent care routine."]
];
function showGrowthStages() {
 const area = document.getElementById("growthStages");
 if (!area) return;
 area.innerHTML = growthData.map(s=>`<div class="col-md-6 col-lg-4"><div class="feature-card"><div class="feature-icon">${s[1]}</div><span class="badge text-bg-success">${s[0]}</span><h5 class="mt-2">${s[2]}</h5><p class="small-muted">${s[3]}</p></div></div>`).join("");
}

const problems = {
 yellow: ["Yellow leaves","Overwatering, poor drainage or sometimes low light.","Check soil moisture. Let the top layer dry if it is wet, and make sure the pot has drainage holes."],
 brown: ["Brown leaf tips","Dry air, irregular watering or mineral build-up may contribute.","Check watering habits, use suitable water and trim fully dry tips with clean scissors."],
 wilting: ["Wilting","The plant may be too dry, too wet or exposed to heat.","Check the soil before watering. Move the plant away from harsh heat and check drainage."],
 slow: ["Slow growth","Insufficient light, lack of nutrients or seasonal dormancy.","Check light requirements and growing conditions. Feed only when appropriate for the plant."],
 pests: ["Pest infestation","Small insects, webbing, sticky residue or damaged leaves.","Separate the affected plant, inspect leaf undersides and use a plant-safe treatment according to its label."],
 rot: ["Possible root rot","Constantly wet soil and poor drainage can damage roots.","Reduce watering, improve drainage and seek gardening advice if roots are soft or smell unpleasant."]
};
function diagnosePlant() {
 const p = problems[document.getElementById("problemSelect").value];
 document.getElementById("diagnosis").innerHTML = `<h4>🌿 ${p[0]}</h4><h6>Possible causes</h6><p>${p[1]}</p><h6>Suggested steps</h6><p>${p[2]}</p><p class="small-muted">These are general suggestions, not a guaranteed diagnosis.</p>`;
}

// The virtual garden is stored in the browser using localStorage.
function getGarden() { return JSON.parse(localStorage.getItem("plantopiaGarden") || "[]"); }
function saveGarden(garden) { localStorage.setItem("plantopiaGarden", JSON.stringify(garden)); }
function updateGarden() {
 const area = document.getElementById("gardenList");
 if (!area) return;
 const garden = getGarden();
 const xp = Number(localStorage.getItem("plantopiaXP") || 0);
 const tasks = Number(localStorage.getItem("plantopiaTasks") || 0);
 document.getElementById("totalPlants").textContent = garden.length;
 document.getElementById("gardenXP").textContent = xp;
 document.getElementById("gardenTasks").textContent = tasks;
 const select = document.getElementById("gardenPlantSelect");
 select.innerHTML = plants.map(p=>`<option value="${p.name}">${p.name}</option>`).join("");
 area.innerHTML = garden.length ? garden.map((name,index)=>{
   const p = plants.find(x=>x.name===name);
   return `<div class="col-6 col-md-4"><div class="plant-card"><img src="${p.image}" alt="${p.name}"><div class="card-body"><h5>${p.name}</h5><p class="small-muted">Keep checking its care needs.</p><button class="btn btn-sm btn-outline-danger" onclick="removeGardenPlant(${index})">Remove</button></div></div></div>`;
 }).join("") : "<p>Your garden is empty. Add your first plant above!</p>";
 let badges = [];
 if (garden.length >= 1) badges.push("🌱 First Plant");
 if (garden.length >= 3) badges.push("🌿 Green Thumb");
 if (tasks >= 1) badges.push("💧 Watering Hero");
 document.getElementById("badgesText").textContent = badges.length ? badges.join("  •  ") : "Add your first plant to begin earning badges.";
}
function addGardenPlant() {
 const name = document.getElementById("gardenPlantSelect").value;
 addPlantByName(name);
}
function addPlantByName(name) {
 const garden = getGarden();
 if (!garden.includes(name)) {
   garden.push(name); saveGarden(garden);
   localStorage.setItem("plantopiaXP", Number(localStorage.getItem("plantopiaXP") || 0) + 10);
   alert(name + " added to your garden! You earned 10 XP.");
 } else { alert("This plant is already in your garden."); }
 updateGarden();
}
function removeGardenPlant(index) {
 const garden = getGarden(); garden.splice(index,1); saveGarden(garden); updateGarden();
}
function completeGardenTask() {
 localStorage.setItem("plantopiaTasks", Number(localStorage.getItem("plantopiaTasks") || 0) + 1);
 localStorage.setItem("plantopiaXP", Number(localStorage.getItem("plantopiaXP") || 0) + 5);
 updateGarden(); alert("Care task completed! You earned 5 XP.");
}

document.addEventListener("DOMContentLoaded", function() {
 showPopularPlants();
 renderPlants();
 showPlantDetails();
 showGrowthStages();
 updateGarden();
 const params = new URLSearchParams(window.location.search);
 const search = params.get("search");
 const category = params.get("category");
 if (search && document.getElementById("plantSearch")) {
   document.getElementById("plantSearch").value = search;
   renderPlants();
 }
 if (category && document.getElementById("categoryFilter")) {
   document.getElementById("categoryFilter").value = category;
   renderPlants();
 }
});
