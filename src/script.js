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

    const animalModal = document.querySelector("#animal-modal");
    const modalTitle = document.querySelector("#animal-modal-title");
    const modalNomeCientifico = document.querySelector("#animal-modal-nome-cientifico");
    const modalEspecie = document.querySelector("#animal-modal-especie");
    const modalClasse = document.querySelector("#animal-modal-classe");
    const modalDescricao = document.querySelector("#animal-modal-descricao");
    const modalCloseButton = document.querySelector(".animal-modal-close");

    animalElements.forEach((animalElement, index) => {
        animalElement.addEventListener("click", () => {
            const animal = AnimalController.animals[index];

            modalTitle.textContent = animal.nome;
            modalNomeCientifico.textContent = `Nome Científico: ${animal.nomeCientifico}`;
            modalEspecie.textContent = `Espécie: ${animal.especie}`;
            modalClasse.textContent = `Classe: ${animal.classe}`;
            modalDescricao.textContent = animal.descricao;
            animalModal.showModal();
        });
    });

    modalCloseButton.addEventListener("click", () => animalModal.close());
    animalModal.addEventListener("click", (event) => {
        if (event.target === animalModal) {
            animalModal.close();
        }
    });
}