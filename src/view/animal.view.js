export default class AnimalView {

    showAnimal(animals) {
        return animals.map((animals) => {
            const animalElement = document.createElement("div");
            animalElement.classList.add("animal");

            const nomeCient = document.createElement("h2");
            nomeCient.textContent = animals.nomeCientifico;

            const nome = document.createElement("p");
            nome.textContent = `Nome: ${animals.nome}`;

            const especie = document.createElement("p");
            especie.textContent = `Espécie: ${animals.especie}`;

            const classe = document.createElement("p");
            classe.textContent = `Classe: ${animals.classe}`;

            const descricao = document.createElement("p");
            descricao.textContent = animals.descricao;

            animalElement.append(nomeCient, nome, especie, classe, descricao);
            return animalElement;
        });
    }
}