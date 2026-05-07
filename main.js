//  Criação de constantes do HTML

// Seleciona o elemento da lista onde as tarefas serão inseridas

const criarTarefa = () => {

    const list = document.querySelector("[data-list]");
    const input = document.querySelector("[data-form-input]")
    const button = document.querySelector("[data-form-button]")
    const value = input.value;

    // Estou Criando uma const chamada task que está acessando o index.html e falando para ele que eu vou querer uma <li></li>
    const task = document.createElement('li'); // Ele irá criar em um local (não definida ainda) uma li
    // Aqui eu acesso a minha task (<li></li>), utilizo a propriedade classlist para acessar a área de classes da tag que eu criei e uso o método add('task') passando a classe task para a minha tag <li></li>

    task.classList.add('task');                // <li class= "task"> </li>
    
    //aqui estou chamando a const list que guarda a <ul></ul> e omseromdp a cpmst task nessa tag.
    list.appendChild.add(task);

}

// Como funciona função secreta
// function somar(numero1, numero2) {
//     console.log(numero1 + numero2)
// }
//como funciona função 
// const somar = (numero1, numero2) => console.log(numero1 + numero2)

