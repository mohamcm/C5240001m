const form = document.getElementById("storyForm");
const storyOutput = document.getElementById("storyOutput");
const saveBtn = document.getElementById("saveStoryBtn");
const copyBtn = document.getElementById("copyStoryBtn");
const savedStoriesDiv = document.getElementById("savedStories");
const errorMsg = document.getElementById("errorMsg");
const toggleBtn = document.getElementById("toggleMode");

let currentStory = "";

toggleBtn.onclick = () => document.body.classList.toggle("dark-mode");
document.addEventListener("DOMContentLoaded", loadStories);

form.addEventListener("submit", function(e){
    e.preventDefault();

    // Inputs-ka lowercase & trim
    const hero = document.getElementById("hero").value.trim().toLowerCase();
    const sidekick = document.getElementById("sidekick").value.trim().toLowerCase();
    const place = document.getElementById("place").value.trim();
    const mission = document.getElementById("mission").value.trim().toLowerCase();

    if(!hero || !sidekick || !place || !mission){
        errorMsg.textContent = "All fields are required!";
        storyOutput.textContent = "Your story will appear here...";
        saveBtn.style.display = "none";
        copyBtn.style.display = "none";
        return;
    }

    errorMsg.textContent = "";

    // Generate story
    currentStory = generateStory(hero, sidekick, place, mission);

    // Update output
    storyOutput.textContent = currentStory;

    // Show buttons only if story is valid
    if(!currentStory.includes("Magacyada ama ciwaanka story-ga waa khaldan")){
        saveBtn.style.display = "inline-block";
        copyBtn.style.display = "inline-block";
    } else {
        saveBtn.style.display = "none";
        copyBtn.style.display = "none";
    }
});

function generateStory(hero, sidekick, place, mission){
    // Java story
    if(hero.includes("jamiila") && sidekick.includes("faadumo") && mission.includes("java")){
        return `CIWAAN: JAVA

Jamiila waa macallimad Java ah oo wax ka dhigta ${place}. Faadumo waa ardayad jecel barnaamijyada.

Faadumo waxay la timid mashruuc Java ah oo ay ku dhibtoonaysay. Jamiila ayaa ku hagtey si xirfad leh ilaa ay si buuxda u fahamtay.

Tan iyo maalintaas, waxay noqdeen saaxiibo waxbarasho oo wada shaqeeya.`;
    }

    // Orod Yahan story
    else if(hero.includes("mohamed") && sidekick.includes("ali") && mission.includes("orod")){
        return `CIWAAN: OROD YAHAN

Mohamed iyo Ali waa laba saaxiibo oo ku nool ${place} oo ku tababarta orod.

Maalin kasta waxay isku diyaariyaan tartan. Mohamed waa dheereeye xawaare leh, Ali-na waa adkaysi badan.

Tartan weyn ayaa la qabtay, ugu dambeyntiina Mohamed kaalinta koowaad ayuu galay, Ali-na kaalinta labaad.

Waxay garteen in saaxiibtinimadu ka muhiimsan tahay guul kasta.`;
    }

    // Invalid input
    else{
        return "Magacyada ama ciwaanka story-ga waa khaldan yihiin. Java story: Jamiila & Faadumo + ciwaan Java. Orod Yahan story: Mohamed & Ali + ciwaan Orod Yahan.";
    }
}

// Save story
saveBtn.onclick = function(){
    let stories = JSON.parse(localStorage.getItem("stories")) || [];
    stories.push(currentStory);
    localStorage.setItem("stories", JSON.stringify(stories));
    loadStories();
};

// Copy story
copyBtn.onclick = function(){
    navigator.clipboard.writeText(currentStory);
    alert("Story copied!");
};

// Load saved stories
function loadStories(){
    savedStoriesDiv.innerHTML = "";
    let stories = JSON.parse(localStorage.getItem("stories")) || [];
    stories.forEach((story, index)=>{
        const div = document.createElement("div");
        div.className = "saved-story";
        div.textContent = story;

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.onclick = () => deleteStory(index);

        div.appendChild(document.createElement("br"));
        div.appendChild(delBtn);
        savedStoriesDiv.appendChild(div);
    });
}

// Delete story
function deleteStory(index){
    let stories = JSON.parse(localStorage.getItem("stories")) || [];
    stories.splice(index, 1);
    localStorage.setItem("stories", JSON.stringify(stories));
    loadStories();
}
