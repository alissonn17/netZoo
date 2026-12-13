import Animal from "../model/animal.model.js";

// Fazer o card aparecer na tela

export default class AnimalController{
    static animals = []

    static addAnimal(nomeCientifico, especie, classe, descricao) {
        this.animals.push(new Animal(nomeCientifico, especie, classe, descricao));
    }

    static getAnimals() {
        return this.animals;
    }
}