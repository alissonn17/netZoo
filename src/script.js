import AnimalController from "./controller/animal.controllers.js";

import animais from "./data/animais.js";

const animalSection = document.querySelector("#animal-section");

//for (let i = 0; i < animais.length; i++) {
    //const [nome, nomeCientifico, especie, classe, descricao] = animais[i];
    //AnimalController.addAnimal(nome, nomeCientifico, especie, classe, descricao);
//}

animais.forEach(([nome, nomeCientifico,  especie, classe, descricao]) => {
    AnimalController.addAnimal(nome, nomeCientifico, especie, classe, descricao);
});

if (animalSection) {
    AnimalController.organizeAnimals();
    const animalElements = AnimalController.getAnimals();
    animalSection.append(...animalElements);
}