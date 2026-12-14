import Animal from "../model/animal.model.js";
import AnimalView from "../view/animal.view.js";

// Fazer o card aparecer na tela

export default class AnimalController{
    static animals = []

    static addAnimal(nomeCientifico, nome, especie, classe, descricao) {
        this.animals.push(new Animal(nomeCientifico, nome, especie, classe, descricao));
    }

    static getAnimals() {
        const animalView = new AnimalView();
        return animalView.showAnimal(this.animals);
    }

    static organizeAnimals() {
        // Organiza animais pela ordem alfabética do nome científico
        this.animals.sort((a, b) => a.nomeCientifico.localeCompare(b.nomeCientifico));
    }
}