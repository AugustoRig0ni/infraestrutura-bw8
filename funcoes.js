const equipamentos = [
    { nome: "Teclados", quantidade: 27},
    { nome: "Mouses", quantidade: 23},
    { nome: "Monitores", quantidade: 6},
    { nome: "Computadores", quantidade: 4},
    { nome: "Macs", quantidade: 4},
    { nome: "HDS", quantidade: 15},
];

function pesquisarEquipamento(event) {
    event.preventDefault();


    const nomeEquipamentos = document.getElementById('Equipamento').value.trim().toLowerCase();
    const equipamento = equipamentos.find(equip => equip.nome.toLowerCase() === nomeEquipamentos);

    const resultadoDiv = document.getElementById('resultado')

    if (!equipamento) {
        resultadoDiv.innerHTML = `<p>Equipamento não encontrado!</p>`;
    } else {  
            resultadoDiv.innerHTML = `<p>Quantidade disponível de ${equipamento.nome}: ${equipamento.quantidade}</p>`;   
        } 
    }

 document.getElementById('Equipamentos').addEventListener('submit', pesquisarEquipamento);

 