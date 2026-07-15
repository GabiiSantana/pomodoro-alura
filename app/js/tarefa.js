const btnAddTarefa = document.querySelector('.app__button--add-task');
const form = document.querySelector('.app__form-add-task');
const textarea = document.querySelector('.app__form-textarea');
const salvar = document.querySelector('.app__form-footer__button--confirm');
let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
const listaTarefas = document.querySelector('.app__section-task-list');
const pDesc = document.querySelector('.app__section-active-task-description');
const removerTarefas = document.querySelector('#btn-remover-todas');
const removerTarefasConcluida = document.querySelector('#btn-remover-concluidas')
let tarefaSelecionada = null
let liTarefaSelecionada = null

btnAddTarefa.addEventListener("click", () => {
    form.classList.remove('hidden');
})

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const tarefa = {
        descricao: textarea.value,
        completa: false
    };
    tarefas.push(tarefa)

    const elementoTarefa = adicionarTarefa(tarefa)
    listaTarefas.append(elementoTarefa)
    atualizarTarefas()
    textarea.value = '';
    form.classList.add('hidden');
})

function atualizarTarefas() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas)) // Guardando a tarefa 
}

function adicionarTarefa(tarefa, indice) {
    const li = document.createElement('li');
    li.classList.add('app__section-task-list-item');
    
    const svg = document.createElement('svg');
    svg.innerHTML = `
    <svg class="app__section-task-icon-status" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="12" fill="#FFF"></circle>
        <path d="M9 16.1719L19.5938 5.57812L21 6.98438L9 18.9844L3.42188 13.4062L4.82812 12L9 16.1719Z" fill="#01080E"></path>
    </svg>
    `

    const p = document.createElement('p');
    p.classList.add('app__section-task-list-item-description');
    p.textContent = tarefa.descricao;

    const btn = document.createElement('button');
    btn.classList.add('app_button-edit')

    btn.onclick = () => {
        const editado = prompt('Qual é o novo nome da tarefa?');
       
        if (editado === null || editado.trim() === '') {
            return;
        }

        p.textContent = editado;
        tarefas[indice].descricao = editado;
        atualizarTarefas()
    }

    const imagemEdit = document.createElement('img')
    imagemEdit.src = "/imagens/edit.png"

    btn.append(imagemEdit)
    li.append(svg)
    li.append(p)
    li.append(btn)

    if(tarefa.completa) {
        li.classList.add('app__section-task-list-item-complete');
        btn.setAttribute('disabled', 'true');
    } else {
        li.onclick = () => {
            document.querySelectorAll('.app__section-task-list-item-active').forEach(element => {
                element.classList.remove('app__section-task-list-item-active')
            })
    
            if (tarefaSelecionada === tarefa) {
                pDesc.textContent = '';
                tarefaSelecionada = null
                liTarefaSelecionada = null
                return
            }
    
            tarefaSelecionada = tarefa
            liTarefaSelecionada = li
    
            pDesc.textContent = tarefa.descricao
            li.classList.add('app__section-task-list-item-active');
        }
    }

    return li
}

tarefas.forEach((tarefa, indice)=> {
    const elementoTarefa = adicionarTarefa(tarefa, indice)
    listaTarefas.append(elementoTarefa);
});

document.addEventListener('focoFinalizado', () => {
    if (tarefaSelecionada && liTarefaSelecionada) {
        liTarefaSelecionada.classList.remove('app__section-task-list-item-active')
        liTarefaSelecionada.classList.add('app__section-task-list-item-complete');
        liTarefaSelecionada.querySelector('button').setAttribute('disabled', 'true');
        tarefaSelecionada.completa = true;
        atualizarTarefas()
    }
})

removerTarefasConcluida.onclick = () => {
    document.querySelectorAll('.app__section-task-list-item-complete').forEach(element => {
        element.remove()
    })
    tarefas = tarefas.filter((tarefa) => !tarefa.completa)
    atualizarTarefas()
}

removerTarefas.onclick = () => {
    tarefas = [];
    document.querySelectorAll('.app__section-task-list-item').forEach(element => {
        element.remove()
    })
    atualizarTarefas()
}