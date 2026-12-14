import Animal from "../model/animal.model.js";
import AnimalView from "../view/animal.view.js";

// Fazer o card aparecer na tela

export default class AnimalController{
    static animals = []

    static addAnimal(nomeCientifico, especie, classe, descricao) {
        this.animals.push(new Animal(nomeCientifico, especie, classe, descricao));
    }

    static getAnimals() {
        const animalView = new AnimalView();
        return animalView.showAnimal(this.animals);
    }
}