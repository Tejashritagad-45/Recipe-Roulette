
const recipeformIn = document.querySelector(".content");
const nameIn = document.querySelector("#name");
const timeIn = document.querySelector("#time");
const difficultyIn = document.getElementsByName("difficulty");
const IngredientsIn = document.querySelector("#Ingredients");
const categoryIn = document.querySelectorAll(".category");
const Addrecipe = document.querySelector(".submit")

const roulette = document.querySelector("#rouletteBtn");
const randomRecipe = document.getElementById("randomRecipe");


const favlist = document.getElementById("favoritesList");
const recentList = document.getElementById("recentList");

//   to store a data 
const recipes = JSON.parse(localStorage.getItem("recipes")) || [];
const favorite = JSON.parse(localStorage.getItem("favorite")) || [];
const recent = JSON.parse(localStorage.getItem("recent")) || [];


function save() {
    localStorage.setItem("recipes", JSON.stringify(recipes));
    localStorage.setItem("favorite", JSON.stringify(favorite));
    localStorage.setItem("recent", JSON.stringify(recent));
}

  // form validation
function validateform(){
    let isValid=true;
    if(nameIn.value.trim().length<3){
        isValid=false;
    }
    if(IngredientsIn.value.trim()===""){
        isValid=false;
    }
    if(timeIn.value<5){
        isValid=false;
    }

    const diffchecked=[...difficultyIn].some(d=>d.checked);
    if(!diffchecked) isValid=false;

    const catchecked=[...categoryIn].some(c=>c.checked);
    if(!catchecked) isValid=false;
    Addrecipe.disabled=!isValid;


}

recipeformIn.addEventListener("input",validateform);



Addrecipe.addEventListener("click", (e) => {
    e.preventDefault();

    let difficultyValue = [...difficultyIn].find(r => r.checked)?.value;
    let categories = [...categoryIn].filter(c => c.checked).map(c => c.value);

    let obj = {
        name: nameIn.value,
        time: timeIn.value,
        difficulty: difficultyValue,
        Ingredients: IngredientsIn.value,
        categories

    };
    recipes.push(obj);
    save();
    displayRecipey();

     recipeformIn.reset();
     alert("Recipe Added!");
 


});




// display card
const Recipecontainers = document.querySelector(".recipe-container");
function displayRecipey() {
    Recipecontainers.innerHTML = "";

    recipes.forEach((recipe, index) => {

        const card = document.createElement("div");
        card.classList.add("card");
        // card.setAttribute("data-index" , index);
        card.dataset.index = index;

        card.innerHTML = ` 
      <h2>${recipe.name}</h2>
      <p><strong>Time:</strong>${recipe.time}</p>
      <p><strong>Difficulty:</strong>${recipe.difficulty}</p>
      <p><strong>Categories:</strong>${recipe.categories.join(", ")}</p>
    


      <button class="cook-btn">Cook This !</button>
      <button class="fav-btn">Add Favorite ⭐</button>
      <button class="del-btn"> 🗑️Delete</button>
      
    `;
        Recipecontainers.appendChild(card)
        // console.log(card);


    });
}
displayRecipey();


Recipecontainers.addEventListener("click", (e) => {
    // e.preventDefault();
    const card = e.target.closest(".card");
    if (!card) return;
     const index = card.dataset.index;
     const recipe = recipes[index];


    if (e.target.classList.contains("del-btn")) {
        recipes.splice(index, 1);
        const favIndex=favorite.indexOf(recipe.name);
        if(favIndex!==-1)favorite.splice(favIndex,1)
        
        for(let i=recent.length-1;i>=0;i--){
        if(recent[i]===recipe.name){
            recent.splice(i,1)
        }
    } 
        save();
        displayRecipey();
        return;
        

    }



    if (e.target.classList.contains("fav-btn")) {
        if (!favorite.includes(recipe.name)) {
            // favorite.splice(favorite.indexOf(recipe.name),1)
            favorite.push(recipe.name);
            save();
            favlist.innerHTML= "";
            favorite.forEach(item=>{
                let li=document.createElement("li");
                li.textContent=item;
                favlist.appendChild(li);
            });

        }

        return;

    }


    if (e.target.classList.contains("cook-btn")) {
        recent.push(recipe.name);
        if (recent.length > 10) recent.shift();
        save();
        recentList.innerHTML="";
        recent.forEach(item=>{
        let li=document.createElement("li");
        li.textContent=item;
        recentList.appendChild(li);
    });
       
        return
    }



});

roulette.addEventListener("click", () => {
    if (recipes.length === 0) {
        alert("no recipes added!");
        return;
    }

    const cards=document.querySelectorAll(".card");
    cards.forEach(c=>c.classList.remove("highlight"));

  const randomIndex = Math.floor(Math.random() * recipes.length);
  const recipe=recipes[randomIndex]
  const selectedCard=cards[randomIndex];
  selectedCard.classList.add("highlight")

    randomRecipe.innerHTML = `
           <h3>${recipe.name}</h3>
           <p><strong>Time:</strong>${recipe.time}</p>
            <p><strong>Difficulty:</strong>${recipe.difficulty}</p>
            <p><strong>Ingredients:</strong>${recipe.Ingredients}</p>
            <p><strong>Category:</strong>${recipe.categories.join(",")}</p>
            <button class="fav-btn">⭐ Add Favourite</button>
            <button class="cook-btn">Cook this</button>
            <button class="del-btn">🗑️ Delete</button>
      
            `;

           const  recents=recents.filter(r=>r !==recipe.name);
           recents = recents.filter(r => r !== recipe.name);
            recents.unshift(recipe.name);


            save();

});











