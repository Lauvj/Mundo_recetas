const recetas = [
  /* ============================================================
     ===============   10 RECETAS ORIGINALES   ==================
     ============================================================ */

  {
    title: "Ensalada mediterránea",
    category: "Vegetariano",
    time: 10,
    servings: 2,
    image: "img/ensaladaMediterranea.jpg",
    ingredients: ["2 Tomates maduros", "1 Pepino", "100g Queso feta", "Un puñado de aceitunas negras", "Aceite de oliva virgen extra", "Orégano seco", "Sal"],
    steps: [
      "Lava los tomates y el pepino. Corta los tomates en gajos y el pepino en rodajas finas.",
      "Coloca las verduras en un bol grande.",
      "Añade el queso feta desmenuzado y las aceitunas.",
      "Aliña con aceite de oliva, sal y orégano al gusto.",
      "Mezcla suavemente antes de servir."
    ],
    createdAt: Date.now() - 86400000 * 2
  },

  {
    title: "Pancakes esponjosos",
    category: "Desayuno",
    time: 20,
    servings: 4,
    image: "img/pancakes.jpg",
    ingredients: ["200g Harina", "250ml Leche", "1 Huevo", "2 cdas Azúcar", "1 cda Polvo de hornear", "30g Mantequilla derretida"],
    steps: [
      "En un bol mezcla la harina, el azúcar y el polvo de hornear.",
      "Agrega la leche y el huevo, batiendo hasta obtener una masa homogénea.",
      "Incorpora la mantequilla derretida y mezcla bien.",
      "Calienta una sartén antiadherente a fuego medio y engrásala ligeramente.",
      "Vierte una porción de masa y cocina hasta que aparezcan burbujas. Voltea y cocina el otro lado.",
      "Sirve con miel o frutas."
    ],
    createdAt: Date.now() - 86400000 * 3
  },

  {
    title: "Brownies clásicos",
    category: "Postres",
    time: 35,
    servings: 8,
    image: "img/brownie.jpg",
    ingredients: ["200g Chocolate negro", "120g Mantequilla", "180g Azúcar", "3 Huevos", "120g Harina"],
    steps: [
      "Precalienta el horno a 180°C.",
      "Derrite el chocolate y la mantequilla al baño maría.",
      "Bate los huevos con el azúcar.",
      "Agrega el chocolate derretido.",
      "Incorpora la harina tamizada.",
      "Hornea 25-30 minutos.",
      "Deja enfriar antes de cortar."
    ],
    createdAt: Date.now() - 86400000
  },

  {
    title: "Lasaña boloñesa",
    category: "Cena",
    time: 60,
    servings: 6,
    image: "img/lasañaboloñesa.jpg",
    ingredients: ["Láminas de pasta", "500g Carne molida", "400g Tomate triturado", "1 Cebolla", "Bechamel", "Queso rallado"],
    steps: [
      "Sofríe la cebolla.",
      "Agrega la carne molida.",
      "Añade el tomate y cocina 15 minutos.",
      "Prepara bechamel.",
      "Arma las capas.",
      "Hornea a 180°C durante 40 minutos."
    ],
    createdAt: Date.now() - 86400000 * 4
  },

  {
    title: "Smoothie de frutos rojos",
    category: "Bebidas",
    time: 5,
    servings: 2,
    image: "img/smoothie.jpg",
    ingredients: ["100g Fresas", "100g Arándanos", "100g Frambuesas", "200g Yogur natural", "1 cda Miel"],
    steps: [
      "Lava las frutas.",
      "Licúa todo hasta que quede cremoso.",
      "Sirve frío."
    ],
    createdAt: Date.now() - 86400000 * 5
  },

  {
    title: "Pizza margarita",
    category: "Cena",
    time: 30,
    servings: 4,
    image: "img/pizza.jpg",
    ingredients: ["Masa de pizza", "Salsa de tomate", "200g Mozzarella fresca", "Hojas de albahaca", "Aceite de oliva"],
    steps: [
      "Precalienta el horno a 220°C.",
      "Extiende la masa.",
      "Agrega salsa y mozzarella.",
      "Hornea 12-15 minutos.",
      "Decora con albahaca."
    ],
    createdAt: Date.now() - 86400000 * 6
  },

  {
    title: "Arepas rellenas",
    category: "Desayuno",
    time: 25,
    servings: 4,
    image: "img/arepas.jpg",
    ingredients: ["2 tazas Harina de maíz", "2 tazas Agua", "1 cdita Sal", "Queso", "Jamón"],
    steps: [
      "Mezcla harina, agua y sal.",
      "Forma arepas.",
      "Cocina 5 minutos por lado.",
      "Rellena con queso y jamón."
    ],
    createdAt: Date.now() - 86400000 * 7
  },

  {
    title: "Tacos de pollo",
    category: "Almuerzo",
    time: 25,
    servings: 3,
    image: "img/tacos.jpg",
    ingredients: ["6 Tortillas de maíz", "2 Pechugas de pollo", "1 Cebolla", "1 Pimiento", "Salsa mexicana"],
    steps: [
      "Cocina el pollo.",
      "Añade cebolla y pimiento.",
      "Calienta tortillas.",
      "Rellena y sirve."
    ],
    createdAt: Date.now() - 86400000 * 8
  },

  {
    title: "Sopa de lentejas",
    category: "Almuerzo",
    time: 40,
    servings: 5,
    image: "img/sopaLentejas.jpg",
    ingredients: ["250g Lentejas", "1 Zanahoria", "1 Cebolla", "1 Tomate", "1 Chorizo", "1L Caldo"],
    steps: [
      "Pica verduras.",
      "Sofríe.",
      "Añade lentejas y caldo.",
      "Agrega el chorizo.",
      "Cocina 30-35 minutos."
    ],
    createdAt: Date.now() - 86400000 * 9
  },

  {
    title: "Ceviche de pescado",
    category: "Cena",
    time: 20,
    servings: 4,
    image: "img/ceviche.jpg",
    ingredients: ["500g Pescado", "1 Cebolla morada", "Jugo de 8 Limones", "Cilantro", "Ají", "Sal"],
    steps: [
      "Corta el pescado.",
      "Cubre con limón.",
      "Agrega cebolla, cilantro y ají.",
      "Mezcla y sirve."
    ],
    createdAt: Date.now() - 86400000 * 10
  },

  /* ============================================================
     ===============   20 RECETAS NUEVAS   =======================
     ============================================================ */

  {
    title: "Arroz chaufa",
    category: "Almuerzo",
    time: 25,
    servings: 3,
    image: "img/chaufa.jpg",
    ingredients: ["2 Tazas arroz", "Pollo", "Huevo", "Salsa de soya", "Cebollín"],
    steps: [
      "Saltea pollo.",
      "Agrega arroz.",
      "Añade huevo revuelto.",
      "Agrega salsa de soya.",
      "Mezcla cebollín."
    ],
    createdAt: Date.now() - 86400000 * 11
  },

  {
    title: "Hamburguesa casera",
    category: "Almuerzo",
    time: 20,
    servings: 2,
    image: "img/hamburguesa.jpg",
    ingredients: ["300g Carne molida", "Pan", "Queso", "Lechuga", "Tomate"],
    steps: [
      "Forma hamburguesas.",
      "Cocina a la plancha.",
      "Arma con vegetales y queso."
    ],
    createdAt: Date.now() - 86400000 * 12
  },

  {
    title: "Pollo al curry",
    category: "Cena",
    time: 30,
    servings: 4,
    image: "img/curry.jpg",
    ingredients: ["Pechugas de pollo", "Leche de coco", "Curry", "Cebolla"],
    steps: [
      "Sofríe cebolla.",
      "Agrega pollo.",
      "Añade curry y leche de coco.",
      "Cocina 15 min."
    ],
    createdAt: Date.now() - 86400000 * 13
  },

  {
    title: "Arequipe casero",
    category: "Postres",
    time: 45,
    servings: 6,
    image: "img/arequipe.jpg",
    ingredients: ["1L Leche", "300g Azúcar", "1 cdita Bicarbonato"],
    steps: [
      "Calienta todo.",
      "Mezcla hasta espesar.",
      "Deja enfriar."
    ],
    createdAt: Date.now() - 86400000 * 14
  },

  {
    title: "Batido de mango",
    category: "Bebidas",
    time: 5,
    servings: 2,
    image: "img/batidoMango.jpg",
    ingredients: ["1 Mango", "Yogur", "Hielo", "Leche"],
    steps: [
      "Licúa todo.",
      "Sirve frío."
    ],
    createdAt: Date.now() - 86400000 * 15
  },

  {
    title: "Pollo al horno",
    category: "Cena",
    time: 50,
    servings: 4,
    image: "img/polloHorno.jpg",
    ingredients: ["Muslos de pollo", "Ajo", "Limón", "Pimienta"],
    steps: ["Marina pollo", "Hornea 45 minutos"],
    createdAt: Date.now() - 86400000 * 16
  },

  {
    title: "Empanadas colombianas",
    category: "Almuerzo",
    time: 35,
    servings: 8,
    image: "img/empanadas.jpg",
    ingredients: ["Harina de maíz", "Carne", "Papa", "Achiote"],
    steps: ["Prepara masa", "Haz el relleno", "Arma y fríe"],
    createdAt: Date.now() - 86400000 * 17
  },

  {
    title: "Croissants fáciles",
    category: "Postres",
    time: 25,
    servings: 6,
    image: "img/croissants.jpg",
    ingredients: ["Masa hojaldre", "Chocolate", "Huevo"],
    steps: ["Corta triángulos", "Agrega chocolate", "Hornea 12 min"],
    createdAt: Date.now() - 86400000 * 18
  },

  {
    title: "Pasta Alfredo",
    category: "Cena",
    time: 20,
    servings: 3,
    image: "img/alfredo.jpg",
    ingredients: ["Pasta", "Crema de leche", "Queso parmesano", "Mantequilla"],
    steps: ["Cocina pasta", "Mezcla crema y queso", "Une todo"],
    createdAt: Date.now() - 86400000 * 19
  },

  {
    title: "Ensalada César",
    category: "Almuerzo",
    time: 10,
    servings: 2,
    image: "img/cesar.jpg",
    ingredients: ["Lechuga", "Pollo", "Crutones", "Parmesano", "Salsa César"],
    steps: ["Corta lechuga", "Agrega pollo y salsa"],
    createdAt: Date.now() - 86400000 * 20
  },

  {
    title: "Huevos rancheros",
    category: "Desayuno",
    time: 12,
    servings: 2,
    image: "img/rancheros.jpg",
    ingredients: ["Huevos", "Tortillas", "Salsa mexicana"],
    steps: ["Fríe tortillas", "Agrega huevos y salsa"],
    createdAt: Date.now() - 86400000 * 21
  },

  {
    title: "Crepes dulces",
    category: "Postres",
    time: 15,
    servings: 4,
    image: "img/crepes.jpg",
    ingredients: ["Harina", "Leche", "Huevo", "Azúcar"],
    steps: ["Haz la mezcla", "Cocina crepes", "Agrega toppings"],
    createdAt: Date.now() - 86400000 * 22
  },

  {
    title: "Tostadas francesas",
    category: "Desayuno",
    time: 10,
    servings: 2,
    image: "img/tostadas.jpg",
    ingredients: ["Pan", "Huevo", "Leche", "Canela"],
    steps: ["Mezcla leche y huevo", "Remoja pan", "Dora"],
    createdAt: Date.now() - 86400000 * 23
  },

  {
    title: "Filete en salsa",
    category: "Cena",
    time: 25,
    servings: 3,
    image: "img/filete.jpg",
    ingredients: ["Carne", "Crema", "Pimienta", "Sal"],
    steps: ["Sella carne", "Agrega salsa"],
    createdAt: Date.now() - 86400000 * 24
  },

  {
    title: "Avena caliente",
    category: "Desayuno",
    time: 7,
    servings: 1,
    image: "img/avena.jpg",
    ingredients: ["Avena", "Leche", "Canela"],
    steps: ["Calienta todo", "Sirve"],
    createdAt: Date.now() - 86400000 * 25
  },

  {
    title: "Chocolatada casera",
    category: "Bebidas",
    time: 8,
    servings: 2,
    image: "img/choco.jpg",
    ingredients: ["Leche", "Cacao", "Azúcar"],
    steps: ["Mezcla y calienta"],
    createdAt: Date.now() - 86400000 * 26
  },

  {
    title: "Puré de papa",
    category: "Almuerzo",
    time: 20,
    servings: 3,
    image: "img/pure.jpg",
    ingredients: ["Papas", "Mantequilla", "Leche"],
    steps: ["Cocina papas", "Tritura y mezcla"],
    createdAt: Date.now() - 86400000 * 27
  },

  {
    title: "Wrap de atún",
    category: "Almuerzo",
    time: 10,
    servings: 2,
    image: "img/wrap.jpg",
    ingredients: ["Tortilla", "Atún", "Lechuga", "Mayonesa"],
    steps: ["Mezcla atún", "Arma wrap"],
    createdAt: Date.now() - 86400000 * 28
  },

  {
    title: "Churros caseros",
    category: "Postres",
    time: 30,
    servings: 6,
    image: "img/churros.jpg",
    ingredients: ["Harina", "Agua", "Azúcar", "Canela"],
    steps: ["Prepara masa", "Fríe", "Cubre con azúcar"],
    createdAt: Date.now() - 86400000 * 29
  },

  {
    title: "Sándwich mixto",
    category: "Cena",
    time: 5,
    servings: 1,
    image: "img/sandwich.jpg",
    ingredients: ["Pan", "Jamón", "Queso"],
    steps: ["Arma y dora"],
    createdAt: Date.now() - 86400000 * 30
  },

  {
    title: "Ensalada de frutas",
    category: "Postres",
    time: 8,
    servings: 2,
    image: "img/frutas.jpg",
    ingredients: ["Banano", "Manzana", "Fresas", "Miel"],
    steps: ["Corta frutas", "Agrega miel"],
    createdAt: Date.now() - 86400000 * 31
  }
];


const grid = document.getElementById("grid");
const modal = document.getElementById("modal-receta");
const modalTitle = document.getElementById("modal-title");
const modalImg = document.getElementById("modal-img");
const modalInfo = document.getElementById("modal-info");
const modalIngredientes = document.getElementById("modal-ingredientes");
const modalPasos = document.getElementById("modal-pasos");

// Render de recetas
function renderRecetas() {
  const q = document.getElementById("q").value.toLowerCase();
  const cat = document.getElementById("byCat").value;
  const ing = document.getElementById("byIng").value.toLowerCase();
  const sort = document.getElementById("sortBy").value;

  let filtradas = recetas.filter(r => {
    const matchNombre = r.title.toLowerCase().includes(q);
    const matchCat = !cat || r.category === cat;
    const matchIng = !ing || r.ingredients.some(i => i.toLowerCase().includes(ing));
    return matchNombre && matchCat && matchIng;
  });

  // Ordenamiento
  if (sort === "az") {
    filtradas.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sort === "time") {
    filtradas.sort((a, b) => a.time - b.time);
  } else if (sort === "new") {
    filtradas.sort((a, b) => b.createdAt - a.createdAt);
  }

  document.getElementById("count").textContent = `${filtradas.length} receta(s) encontrada(s)`;

  grid.innerHTML = "";
  filtradas.forEach(r => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${r.image}" alt="${r.title}">
      <div class="card-body">
        <h3>${r.title}</h3>
        <p class="muted">${r.category} · ⏱ ${r.time} min · 👥 ${r.servings} porciones</p>
        <button class="btn-primary ver-receta">Ver receta</button>
      </div>
    `;
    grid.appendChild(card);

    card.querySelector(".ver-receta").addEventListener("click", () => abrirModal(r));
  });
}

// Abrir modal
function abrirModal(receta) {
  modalTitle.textContent = receta.title;
  modalImg.src = receta.image;
  modalImg.alt = receta.title;
  modalInfo.textContent = `${receta.category} · ⏱ ${receta.time} min · 👥 ${receta.servings} porciones`;

  modalIngredientes.innerHTML = "";
  receta.ingredients.forEach(i => {
    const li = document.createElement("li");
    li.textContent = i;
    modalIngredientes.appendChild(li);
  });

  modalPasos.innerHTML = "";
  receta.steps.forEach(p => {
    const li = document.createElement("li");
    li.textContent = p;
    modalPasos.appendChild(li);
  });

  modal.showModal();
}

// Cerrar modal
document.getElementById("cerrar-modal").addEventListener("click", () => modal.close());

// Render inicial
renderRecetas();

// Eventos de filtros
["q", "byCat", "byIng", "sortBy"].forEach(id => {
  document.getElementById(id).addEventListener("input", renderRecetas);
});
