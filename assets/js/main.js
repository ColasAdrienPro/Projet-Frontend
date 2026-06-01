
const recipes = {
    tartiflette: {
        title: 'Tartiflette',
        time: '55 min',
        ingredients: ['1 kg pommes de terre', '200 g lardons', '1 reblochon', '2 oignons', '20 cl crème fraîche'],
        steps: ['Cuire les pommes de terre', 'Faire revenir oignons et lardons', 'Assembler', 'Ajouter le reblochon', 'Enfourner 25 min à 200°C']
    },
    tiramisu: {
        title: 'Tiramisu au Spéculoos',
        time: '4h30',
        ingredients: ['250 g mascarpone', '3 œufs', '80 g sucre', '200 g spéculoos', 'café fort'],
        steps: ['Séparer les œufs', 'Préparer la crème', 'Monter les blancs', 'Faire les couches', 'Réfrigérer 4h']
    }
};

function openRecipe(id) {
    const r = recipes[id];
    recipeContent.innerHTML = `
<h2 class="text-5xl mb-4">${r.title}</h2>
<p class="mb-6 text-orange-300">Temps : ${r.time}</p>

<div class="flex flex-wrap gap-2 mb-6">
<button onclick="favorite('${id}')" class="px-4 py-2 bg-orange-500 rounded-xl">⭐ Favori</button>
<button onclick="shareRecipe('${r.title}')" class="px-4 py-2 bg-orange-500 rounded-xl">📤 Partager</button>
<button onclick="window.print()" class="px-4 py-2 bg-orange-500 rounded-xl">🖨️ Imprimer</button>
<button onclick="copyRecipe('${r.title}')" class="px-4 py-2 bg-orange-500 rounded-xl">📋 Copier</button>
</div>

<h3 class="text-2xl mb-3">Ingrédients</h3>
<ul class="space-y-2 mb-8">
${r.ingredients.map(x => `<li onclick="this.classList.toggle('checked')" class="cursor-pointer">${x}</li>`).join('')}
</ul>

<h3 class="text-2xl mb-3">Préparation</h3>
<ol class="list-decimal ml-6 space-y-2">
${r.steps.map(x => `<li>${x}</li>`).join('')}
</ol>`;

    overlay.classList.remove('hidden');
}

function closePopup() { overlay.classList.add('hidden'); }
function outsideClose(e) { if (e.target === overlay) closePopup(); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePopup(); });

function favorite(id) {
    localStorage.setItem('favorite_' + id, 'true');
    alert('Ajoutée aux favoris ❤️');
}

async function shareRecipe(title) {
    if (navigator.share) { await navigator.share({ title }); }
    else { navigator.clipboard.writeText(title); }
}

function copyRecipe(title) {
    navigator.clipboard.writeText(title);
    alert('Recette copiée');
}
