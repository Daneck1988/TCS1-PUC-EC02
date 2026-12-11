/**********************
 * Definição de Dados *
 **********************/

function Funcionario(nome, idade, cargo, salario){
	this.nome = nome
	this.idade = idade
	this.cargo = cargo
	this.salario = salario

	this.getNome = function(){return this.nome}
	this.getIdade = function(){return this.idade}
	this.getCargo = function(){return this.cargo}
	this.getSalario = function(){return this.salario}

	this.setNome = function(x){this.nome = x}
	this.setIdade = function(x){this.idade = x}
	this.setCargo = function(x){this.cargo = x}
	this.setSalario = function(x){this.salario = x}

	this.toString = function(){
		return `Nome: ${this.nome}, Idade: ${this.idade}, Cargo: ${this.cargo}, Salário: ${this.salario}`
	}
}

let funcionarios = []

/**************************
 * Elementos do Documento *
 **************************/
let formNome = document.getElementById("nome")
let formIdade = document.getElementById("idade")
let formCargo = document.getElementById("cargo")
let formSalario = document.getElementById("salario")
let formCadastrar = document.getElementById("cadastrarFuncionario")

let tabelaFuncionarios = document.getElementById("tabelaDados")

let reportOutput = document.getElementById("progOutput")
let reportSalOv5k = document.getElementById("btnMaior5k")
let reportAvgSal = document.getElementById("btnMediaSalario")
let reportUniqueRoles = document.getElementById("btnCargosUnicos")
let reportNamesAllcaps = document.getElementById("btnNomesMaiusculo")

/*************************
 * Manipulação da Tabela *
 *************************/

function redesenharTabela(){
	let tabelaContent = document.createElement("tbody")

	let tabelaHeader = document.createElement("tr")
	tabelaHeader.innerHTML = "<th></th>\n<th>Nome</th>\n<th>Idade</th>\n<th>Cargo</th>\n<th>Salário</th>"
	tabelaContent.appendChild(tabelaHeader)

	for(let i = 0; i < funcionarios.length; i++){
		let tabelaLinha = document.createElement("tr")

		let tabelaLinhaBotoes = document.createElement("td")
		let tabelaLinhaEdit = document.createElement("button")
		tabelaLinhaEdit.textContent = "Editar"
		tabelaLinhaEdit.onclick = () => editarFuncionario(i)
		tabelaLinhaBotoes.appendChild(tabelaLinhaEdit)
		let tabelaLinhaDelete = document.createElement("button")
		tabelaLinhaDelete.textContent = "Deletar"
		tabelaLinhaDelete.onclick = () => excluirFuncionario(i)
		tabelaLinhaBotoes.appendChild(tabelaLinhaDelete)

		let tabelaLinhaNome = document.createElement("td")
		tabelaLinhaNome.innerHTML = funcionarios[i].nome

		let tabelaLinhaIdade = document.createElement("td")
		tabelaLinhaIdade.innerHTML = funcionarios[i].idade

		let tabelaLinhaCargo = document.createElement("td")
		tabelaLinhaCargo.innerHTML = funcionarios[i].cargo

		let tabelaLinhaSalario = document.createElement("td")
		tabelaLinhaSalario.innerHTML = funcionarios[i].salario

		tabelaLinha.appendChild(tabelaLinhaBotoes)
		tabelaLinha.appendChild(tabelaLinhaNome)
		tabelaLinha.appendChild(tabelaLinhaIdade)
		tabelaLinha.appendChild(tabelaLinhaCargo)
		tabelaLinha.appendChild(tabelaLinhaSalario)

		tabelaContent.appendChild(tabelaLinha)
	}

	tabelaFuncionarios.innerHTML = ""
	tabelaFuncionarios.appendChild(tabelaContent)
}

function cadastrarFuncionario(){
	funcionarios.push(new Funcionario(formNome.value, formIdade.value, formCargo.value, formSalario.value))
	formNome.value = ""
	formIdade.value = ""
	formCargo.value = ""
	formSalario.value = ""
	redesenharTabela()
}

function editarFuncionario(index){
	formNome.value = funcionarios[index].getNome()
	formIdade.value = funcionarios[index].getIdade()
	formCargo.value = funcionarios[index].getCargo()
	formSalario.value = funcionarios[index].getSalario()

	formCadastrar.innerHTML = "Atualizar"
	formCadastrar.onclick = () => editarFuncionarioAplicar(index)
}

function editarFuncionarioAplicar(index){
	funcionarios[index].setNome(formNome.value)
	funcionarios[index].setIdade(formIdade.value)
	funcionarios[index].setCargo(formCargo.value)
	funcionarios[index].setSalario(formSalario.value)

	formNome.value = ""
	formIdade.value = ""
	formCargo.value = ""
	formSalario.value = ""

	formCadastrar.innerHTML = "Cadastrar"
	formCadastrar.onclick = () => cadastrarFuncionario()

	redesenharTabela()
}

function excluirFuncionario(index){
	funcionarios.splice(index, 1)
	redesenharTabela()
}

/**************
 * Relatórios *
 **************/
function CalcularSalarioAcimaDoAlvo(alvo = 5000){
	reportOutput.innerHTML = `Funcionários com salário acima de R$${alvo}:<br>`

	funcionarios.filter(funcionario => funcionario.getSalario() > alvo)
	.forEach(funcionario => reportOutput.innerHTML += `${funcionario.getNome()}<br>`);
}

function CalcularMediaSalarial(){
	let n = 0
	let media = funcionarios.reduce((acc, funcionario) => {
		n += 1;
		return acc + (funcionario.getSalario() - acc)/n
	}, 0)

	reportOutput.innerHTML = `A média salarial é de R$${media.toFixed(2)}<br>`
}

function MostrarCargosUnicos(){
	cargos = new Set()
	funcionarios.reduce((prev, curr) => cargos.add(curr.getCargo()))
	reportOutput.innerHTML = "Cargos da empresa:<br>"
	cargos.forEach(cargo => reportOutput.innerHTML += `${cargo}<br>`)
}

function MostrarNomesAllcaps(){
	nomesAC = funcionarios.map(funcionario => funcionario.getNome().toUpperCase())
	
	reportOutput.innerHTML = "Nomes em All Caps:<br>"
	nomesAC.forEach(nome => reportOutput.innerHTML += `${nome}<br>`)
}

/********
 * Main *
 ********/
formCadastrar.onclick = () => cadastrarFuncionario()

reportSalOv5k.onclick = () => CalcularSalarioAcimaDoAlvo()
reportAvgSal.onclick = () => CalcularMediaSalarial()
reportUniqueRoles.onclick = () => MostrarCargosUnicos()
reportNamesAllcaps.onclick = () => MostrarNomesAllcaps()

redesenharTabela()

/*********
 * Debug *
 *********/

// Valores gerados por IA. Único uso de IA nesta tarefa
function dnkdata(){
	funcionarios.push(new Funcionario("Olivia", 34, "Software Engineer", 95000))
	funcionarios.push(new Funcionario("Liam", 28, "Data Analyst", 72000))
	funcionarios.push(new Funcionario("Emma", 45, "Product Manager", 128000))
	funcionarios.push(new Funcionario("Noah", 19, "Intern", 32000))
	funcionarios.push(new Funcionario("Ava", 52, "CTO", 210000))
	funcionarios.push(new Funcionario("Ethan", 31, "DevOps Engineer", 105000))
	funcionarios.push(new Funcionario("Sophia", 24, "UX Designer", 68000))
	funcionarios.push(new Funcionario("Mason", 41, "Engineering Manager", 155000))
	funcionarios.push(new Funcionario("Isabella", 37, "HR Specialist", 61000))
	funcionarios.push(new Funcionario("Lucas", 22, "Junior Developer", 54000))
	funcionarios.push(new Funcionario("Mia", 29, "Marketing Coordinator", 58000))
	funcionarios.push(new Funcionario("Logan", 58, "VP of Sales", 185000))
	funcionarios.push(new Funcionario("Charlotte", 26, "QA Engineer", 74000))
	funcionarios.push(new Funcionario("Elijah", 33, "Backend Developer", 98000))
	funcionarios.push(new Funcionario("Amelia", 47, "Finance Director", 162000))
	funcionarios.push(new Funcionario("James", 20, "Support Technician", 41000))
	funcionarios.push(new Funcionario("Harper", 39, "Scrum Master", 112000))
	funcionarios.push(new Funcionario("Benjamin", 55, "Chief Architect", 195000))
	funcionarios.push(new Funcionario("Evelyn", 23, "Content Strategist", 56000))
	funcionarios.push(new Funcionario("Alexander", 30, "Frontend Developer", 92000))
	funcionarios.push(new Funcionario("Abigail", 36, "Business Analyst", 87000))
	funcionarios.push(new Funcionario("Michael", 49, "Operations Manager", 134000))
	funcionarios.push(new Funcionario("Emily", 27, "Recruiter", 63000))
	funcionarios.push(new Funcionario("Daniel", 42, "Security Engineer", 141000))
	funcionarios.push(new Funcionario("Elizabeth", 25, "Data Scientist", 108000))
	funcionarios.push(new Funcionario("Henry", 61, "CEO", 320000))
	funcionarios.push(new Funcionario("Sofia", 32, "Mobile Developer", 101000))
	funcionarios.push(new Funcionario("Jackson", 21, "Junior Designer", 47000))
	funcionarios.push(new Funcionario("Aria", 44, "Legal Counsel", 149000))
	funcionarios.push(new Funcionario("Sebastian", 38, "Site Reliability Engineer", 126000))
	redesenharTabela()
}
dnkdata()
