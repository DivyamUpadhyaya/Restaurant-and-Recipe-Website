// Frontend helper for calling the backend API
const API_BASE = window.location.origin; // same origin when served by Express

async function loadMenu() {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;
  try {
    const res = await fetch(`${API_BASE}/api/menu`);
    const items = await res.json();
    grid.innerHTML = items.map(i => `
      <div class="card">
        <img src="${i.imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600'}" alt="${i.name}" style="width:100%; border-radius:12px; margin-bottom:8px;">
        <h3>${i.name}</h3>
        <div class="badge">${i.category}</div>
        <p style="margin:8px 0">${i.description || ""}</p>
        <div class="price">₹${i.price}</div>
        <div style="margin-top:8px;"><span class="badge">${i.available ? "Available" : "Sold out"}</span></div>
      </div>
    `).join("");
  } catch (e) {
    grid.innerHTML = "<p>Failed to load menu.</p>";
  }
}

function handleRecipeForm() {
  const form = document.getElementById("recipeForm");
  if (!form) return;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    // Convert ingredients string to array on backend; here just send as string
    const res = await fetch(`${API_BASE}/api/recipes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (res.ok) {
      form.reset();
      loadRecipes();
      alert("Recipe submitted!");
    } else {
      alert("Failed to submit recipe");
    }
  });
}

async function loadRecipes() {
  const grid = document.getElementById("recipeGrid");
  if (!grid) return;
  try {
    const res = await fetch(`${API_BASE}/api/recipes`);
    const items = await res.json();
    grid.innerHTML = items.map(r => `
      <div class="card">
        <img src="${r.imageUrl || 'https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=600'}" alt="${r.title}" style="width:100%; border-radius:12px; margin-bottom:8px;">
        <h3>${r.title}</h3>
        <p>${r.description || ""}</p>
        <p style="margin-top:6px;"><b>Ingredients:</b> ${(r.ingredients || []).join(", ")}</p>
        <details style="margin-top:6px;">
          <summary>Instructions</summary>
          <p>${r.instructions}</p>
        </details>
      </div>
    `).join("");
  } catch (e) {
    grid.innerHTML = "<p>Failed to load recipes.</p>";
  }
}

function handleFeedbackForm() {
  const form = document.getElementById("feedbackForm");
  if (!form) return;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const res = await fetch(`${API_BASE}/api/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (res.ok) {
      form.reset();
      loadFeedback();
      alert("Thanks for your feedback!");
    } else {
      alert("Failed to submit feedback");
    }
  });
}

async function loadFeedback() {
  const list = document.getElementById("feedbackList");
  if (!list) return;
  try {
    const res = await fetch(`${API_BASE}/api/feedback`);
    const items = await res.json();
    list.innerHTML = items.map(f => `
      <div class="card">
        <h3>${f.name}</h3>
        <p style="margin:6px 0;">${f.message}</p>
        <div class="badge">Rating: ${f.rating}/5</div>
      </div>
    `).join("");
  } catch (e) {
    list.innerHTML = "<p>Failed to load feedback.</p>";
  }
}
