export default class AnimalView {
    constructor(animal) {    
        this.listanimal = animal;
    }

    showAnimal() {
        return this.listanimal.map((animal) => {
            const animalElement = document.createElement("div");
            animalElement.classList.add("animal");

            const nome = document.createElement("h2");
            nome.textContent = animal.nomeCientifico;

            const especie = document.createElement("p");
            especie.textContent = `Espécie: ${animal.especie}`;

            const classe = document.createElement("p");
            classe.textContent = `Classe: ${animal.classe}`;

            const descricao = document.createElement("p");
            descricao.textContent = animal.descricao;

            animalElement.append(nome, especie, classe, descricao);
            return animalElement;
        });
    }
}