const form = document.getElementById('form-contato');
const imgContato = '<img src="./images/contato.png" alt="Emoji de contato"/>';
const nomesContatos = [];
const numerosContatos = [];

let linhas = '';

form.addEventListener('submit', function(e){
    e.preventDefault();

    adicionaLinha();
    atualizaTabela();
    atualizaNumeroContatos();

});

function adicionaLinha() {
    const inputNomeContato = document.getElementById('nome-contato');
    const inputNumeroContato = document.getElementById('numero-contato');

    if(nomesContatos.includes(inputNomeContato.value)){
        alert(`O contato: ${inputNomeContato.value} já foi cadastrado`);
    }else if(numerosContatos.includes(inputNumeroContato.value)) {
        alert(`O número: ${inputNumeroContato.value} já foi cadastrado`);
    }else{
        nomesContatos.push(inputNomeContato.value);
        numerosContatos.push(inputNumeroContato.value);

        let linha = '<tr>';
        linha +=`<td>${imgContato}</td>`;
        linha +=`<td>${inputNomeContato.value}</td>`;
        linha +=`<td>${inputNumeroContato.value}</td>`;
        linha += '</tr>';

        linhas += linha;
    }

    inputNomeContato.value = '';
    inputNumeroContato.value = '';
    
}

function atualizaTabela() {
    const corpoTabela = document.querySelector('tbody');
    corpoTabela.innerHTML = linhas;
}

function atualizaNumeroContatos() {
    const totalContatos = calculaTotalContatos();
    document.getElementById('total-contatos').innerHTML = totalContatos;
}

function calculaTotalContatos(){
    let somaTotalContatos = 0
    console.log(numerosContatos.length);
    for(let i = 0; i < numerosContatos.length; i++){
        somaTotalContatos += 1;
    }

    return somaTotalContatos;
}