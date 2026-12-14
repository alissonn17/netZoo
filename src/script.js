import AnimalController from "./controller/animal.controllers.js";

import animais from "./data/animais.js";

const animalSection = document.querySelector("#animal-section");

//for (let i = 0; i < animais.length; i++) {
    //const [nomeCientifico, especie, classe, descricao] = animais[i];
    //AnimalController.addAnimal(nomeCientifico, especie, classe, descricao);
//}

animais.forEach(([nomeCientifico, especie, classe, descricao]) => {
    AnimalController.addAnimal(nomeCientifico, especie, classe, descricao);
});

if (animalSection) {
    const animalElements = AnimalController.getAnimals();
    animalSection.append(...animalElements);
}