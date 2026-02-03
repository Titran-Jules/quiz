const quizTheme = [
    {
        id: 1,
        questions: [
            {
                question: "Quel est le sous-titre officiel du prochain film de James Cameron ?",
                options: ["La Voie de la Glace", "Fire and Ash (De feu et de Cendre)", "Le Royaume d'Eywa", "Le Porteur de Lumière"],
                answer: "Fire and Ash (De feu et de Cendre)"
            },
            {
                question: "Comment s'appelle l'agent de la Cellule Anti-Terroriste incarné par Kiefer Sutherland ?",
                options: ["Jack Bauer", "Jason Bourne", "Ethan Hunt", "Bryan Mills"],
                answer: "Jack Bauer"
            },
            {
                question: "Qui est le créateur et l'acteur principal qui porte le projet au cinéma ?",
                options: ["Alain Chabat", "Alexandre Astier", "Jean Dujardin", "Albert Dupontel"],
                answer: "Alexander Astier"
            },
            {
                question: "Quel personnage détestant le lundi a eu droit à son film cette année ?",
                options: ["Scooby-Doo", "Garfield", "Tom (de Tom et Jerry)", "Shrek"],
                answer: "Garfield"
            },
            {
                question: "Quel est le titre de la série choc sur le harcèlement créée par Richard Gadd ?",
                options: ["You", "Mon Petit Renne", "The Watcher", "Obsession"],
                answer: "Mon Petit Renne"
            }
        ]
    },
    {
        id: 2,
        questions: [
            {
                question: "Quel groupe britannique a sorti l'album culte 'The Dark Side of the Moon' en 1973 ?",
                options: ["The Beatles", "Pink Floyd", "Led Zeppelin", "The Who"],
                answer: "Pink Floyd"
            },
            {
                question: "Quel instrument possède exactement 88 touches sur un modèle standard ?",
                options: ["La Harpe", "L'Accordéon", "Le Piano", "Le Clavecin"],
                answer: "Le Piano"
            },
            {
                question: "Qui est surnommé le 'King of Pop' ?",
                options: ["Elvis Presley", "Prince", "Michael Jackson", "Justin Timberlake"],
                answer: "Michael Jackson"
            },
            {
                question: "Quel compositeur classique est devenu sourd vers la fin de sa vie ?",
                options: ["Mozart", "Bach", "Beethoven", "Chopin"],
                answer: "Beethoven"
            },
            {
                question: "Quel terme musical désigne une augmentation graduelle du volume sonore ?",
                options: ["Diminuendo", "Crescendo", "Staccato", "Legato"],
                answer: "Crescendo"
            }
        ]   
    },
    {
        id: 3,
        questions: [       
            {
                question: "Quel est le point culminant de la Terre ?",
                options: ["Le K2", "Le Mont Everest", "Le Kilimandjaro", "Le Mont Blanc"],
                answer: "Le Mont Everest"
            },
            {
                question: "Quel est le plus grand continent du monde en terme de superficie",
                options: ["Le Canada", "La Russie", "Les Etats-Unis", "La Chine"],
                answer: "La Russie"
            },
            {
                question: "Quelle est la capitale de l'Australie ?",
                options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
                answer: "Canberra"
            },
            {
                question: "Quel est le plus long fleuve du monde ?",
                options: ["Le Nil", "L'Amazone", "Le Yangtsé", "Le Mississippi"],
                answer: "L'Amazone"
            },
            {
                question: "Quel continent possède le plus grand nombre de pays ?",
                options: ["L'Afrique", "L'Asie", "L'Europe", "L'Amérique du Sud"],
                answer: "L'Afrique"
            }
        ]
    }
];

const question_text = document.querySelector("#question-zone");
const options_zone = document.querySelector("#options-zone");
let count = document.querySelector(".count");

const ligne1 = document.querySelector("#ligne1");
const ligne2 = document.querySelector("#ligne2");
const ligne3 = document.querySelector("#ligne3");
const ligne4 = document.querySelector("#ligne4");
const ligne5 = document.querySelector("#ligne5");

const tab_ligne = [ligne1, ligne2, ligne3, ligne4, ligne5];

let i = 0;
let score = 0;
let nb_question = 0;
let currentTheme = null;
let currentQuestion;

function verifieReponse (value, answer, button) {
    if (value == answer) {
        button.style.backgroundColor = "#0BD1B5";
        tab_ligne[i].style.backgroundColor = "#0BD1B5";
        score++;
    } else {
        button.style.backgroundColor = "red";
        tab_ligne[i].style.backgroundColor = "red";
        
    }
    const allButtons = document.querySelectorAll(".option-btn").forEach(btn => {
        btn.disabled = true;
        if (btn.textContent == answer) {
            btn.style.border = "2px solid #0BD1B5";
        }
    });
}

function afficherQuestion () {
    currentQuestion = currentTheme.questions[i];
    question_text.textContent = currentQuestion.question;
    count.textContent = `Score : ${score}/5`;
    options_zone.innerHTML = "";
    currentQuestion.options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;
        button.classList.add("option-btn");
        button.addEventListener("click", () => {
            verifieReponse(option, currentQuestion.answer, button);
            count.textContent = `Score : ${score}/5`;
        });
        options_zone.appendChild(button);
    });
}

function demarrezQuiz (theme) {
    currentTheme = theme;
    i = 0;
    score = 0;
    const game_section = document.querySelector("#game-section");
    game_section.classList.remove("game-close");
    game_section.classList.add("game-active");
    document.querySelector(".ligne-vide").style.display = "flex";
    next.style.display = "flex";
    document.querySelector("main").style.display = "none";
    document.querySelector(".theme-section").style.display = "none";
    afficherQuestion();
}


const theme_card = document.querySelectorAll(".theme-card");
theme_card.forEach(card => {
    card.addEventListener("click", (event) => {
        const themeId = parseInt(event.currentTarget.dataset.id);
        const themeChoisi = quizTheme.find(t => t.id == themeId);
        if (themeChoisi) {
            demarrezQuiz(themeChoisi);
        }
    });
});

const next = document.querySelector("#next");
const reset = document.querySelector("#reset");

next.addEventListener("click", () => {
    i++;
    if (i<5) {
        afficherQuestion();
    }
    else {
        question_text.textContent = "Félicitation !! ✨🎉";
        options_zone.innerHTML = "";
        next.style.display = "none";
        next.classList.add("next-close");
        reset.classList.remove("reset-btn");
        reset.classList.add("reset-btn-open");
    }
});

reset.addEventListener("click", () => {
    window.location.reload();
});