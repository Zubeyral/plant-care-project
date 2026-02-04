const plantsDatabase = [
    {
        id: 1,
        name: "Snake Plant",
        scientificName: "Sansevieria trifasciata",
        emoji: "🌿",
        description: "The snake plant is one of the most tolerant houseplants.",
        careTips: ["Water every 2-6 weeks", "Bright, indirect light", "Well-draining soil"],
        wateringSchedule: "Water every 2-6 weeks depending on season."
    },
    // Ku dar xogta dhirta kale halkan...
];

const plantsGrid = document.getElementById('plantsGrid');
const plantModal = document.getElementById('plantModal');

function loadPlants() {
    plantsGrid.innerHTML = '';
    plantsDatabase.slice(0, 6).forEach(plant => {
        const plantCard = document.createElement('div');
        plantCard.className = 'plant-card';
        plantCard.innerHTML = `
            <div class="plant-sticker"><div style="font-size: 5rem;">${plant.emoji}</div></div>
            <div class="plant-info">
                <h3>${plant.name}</h3>
                <a href="#" class="plant-button" data-id="${plant.id}">Care Details</a>
            </div>
        `;
        plantsGrid.appendChild(plantCard);
    });

    document.querySelectorAll('.plant-button').forEach(btn => {
        btn.addEventListener('click', (e) => showPlantDetail(parseInt(e.target.dataset.id)));
    });
}

document.addEventListener('DOMContentLoaded', loadPlants);