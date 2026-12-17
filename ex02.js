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
let funcionarioEditando = null
let funcionarioEditandoBtn = null

function getArrayFromLocalStorage(){
	funcionarios = []
	for(let nome in localStorage){
		if(localStorage.hasOwnProperty(nome)){
			propriedades = localStorage.getItem(nome).split(";")
			funcionarios.push(new Funcionario(nome, propriedades[0], propriedades[1], propriedades[2]))
		}
	}
}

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
		tabelaLinhaEdit.onclick = () => editarFuncionario(event, i)
		tabelaLinhaEdit.classList.add("btn-outline")
		tabelaLinhaEdit.classList.add("theme-success")
		tabelaLinhaBotoes.appendChild(tabelaLinhaEdit)
		let tabelaLinhaDelete = document.createElement("button")
		tabelaLinhaDelete.textContent = "Deletar"
		tabelaLinhaDelete.onclick = () => excluirFuncionario(i)
		tabelaLinhaDelete.style["margin-left"] = "10px"
		tabelaLinhaDelete.classList.add("btn-outline")
		tabelaLinhaDelete.classList.add("theme-danger")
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

function validarEntrada(nome, idade, cargo, salario){
	if(nome != "" && localStorage.getItem(nome) !== null){
		alert("Nome já existe na tabela!")
		return false
	}
	if(nome.includes(";")){
		alert("Nome não pode conter ';'!")
		return false
	}
	if(isNaN(idade)){
		alert("Idade inválida, deve ser um número!")
		return false
	}
	if(cargo.includes(";")){
		alert("Cargo não pode conter ';'!")
		return false
	}
	if(isNaN(salario)){
		alert("Salário inválido, deve ser um número!")
		return false
	}
	return true
}

function cadastrarFuncionario(){
	if(formNome.value == "" || formIdade.value == "" || formCargo.value == "" || formSalario.value == "") return
	if(!validarEntrada(formNome.value, formIdade.value, formCargo.value, formSalario.value)) return

	localStorage.setItem(formNome.value, `${formIdade.value};${formCargo.value};${formSalario.value}`)
	funcionarios.push(new Funcionario(formNome.value, formIdade.value, formCargo.value, formSalario.value))
	console.log(`Novo funcionário salvo: ${funcionarios[funcionarios.length-1]}`)

	formNome.value = ""
	formIdade.value = ""
	formCargo.value = ""
	formSalario.value = ""

	redesenharTabela()
}

function editarFuncionario(evt, index){
	formNome.value = funcionarios[index].getNome()
	formIdade.value = funcionarios[index].getIdade()
	formCargo.value = funcionarios[index].getCargo()
	formSalario.value = funcionarios[index].getSalario()
	funcionarioEditando = index
	funcionarioEditandoBtn = evt.currentTarget

	formCadastrar.innerHTML = "Atualizar"
	funcionarioEditandoBtn.classList.add("disabled")
	funcionarioEditandoBtn.classList.add("btn-solid")
	funcionarioEditandoBtn.classList.remove("btn-outline")
	funcionarioEditandoBtn.onclick = () => {}
	
	formCadastrar.onclick = () => editarFuncionarioAplicar(index)
}

function editarFuncionarioAplicar(index){
	localStorage.removeItem(funcionarios[index].getNome())
	funcionarios[index].setNome(formNome.value)
	funcionarios[index].setIdade(formIdade.value)
	funcionarios[index].setCargo(formCargo.value)
	funcionarios[index].setSalario(formSalario.value)
	localStorage.setItem(funcionarios[index].getNome(), `${funcionarios[index].getIdade()};${funcionarios[index].getCargo()};${funcionarios[index].getSalario()}`)

	formNome.value = ""
	formIdade.value = ""
	formCargo.value = ""
	formSalario.value = ""

	formCadastrar.innerHTML = "Cadastrar"
	formCadastrar.onclick = () => cadastrarFuncionario()

	funcionarioEditando = null
	funcionarioEditandoBtn.classList.remove("disabled")
	funcionarioEditandoBtn.classList.remove("btn-solid")
	funcionarioEditandoBtn.classList.add("btn-outline")
	funcionarioEditandoBtn.onclick = () => editarFuncionario(this, index)
	funcionarioEditandoBtn = null

	redesenharTabela()
}

function excluirFuncionario(index){
	if(index === funcionarioEditando){
		alert("Não pode deletar quem está sendo editado!")
		return
	}
	localStorage.removeItem(funcionarios[index].getNome())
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

getArrayFromLocalStorage()
redesenharTabela()

/*********
 * Debug *
 *********/

// Valores gerados por IA. Único uso de IA nesta tarefa
function directAdd(nome, idade, cargo, salario){
	if(!validarEntrada(nome, idade, cargo, salario)) return
	localStorage.setItem(nome, `${idade};${cargo};${salario}`)
	funcionarios.push(new Funcionario(nome, idade, cargo, salario))
}

function dnkdata(){
	directAdd("Olivia", 34, "Software Engineer", 95000)
	directAdd("Liam", 28, "Data Analyst", 72000)
	directAdd("Emma", 45, "Product Manager", 128000)
	directAdd("Noah", 19, "Intern", 32000)
	directAdd("Ava", 52, "CTO", 210000)
	directAdd("Ethan", 31, "DevOps Engineer", 105000)
	directAdd("Sophia", 24, "UX Designer", 68000)
	directAdd("Mason", 41, "Engineering Manager", 155000)
	directAdd("Isabella", 37, "HR Specialist", 61000)
	directAdd("Lucas", 22, "Junior Developer", 54000)
	directAdd("Mia", 29, "Marketing Coordinator", 58000)
	directAdd("Logan", 58, "VP of Sales", 185000)
	directAdd("Charlotte", 26, "QA Engineer", 74000)
	directAdd("Elijah", 33, "Backend Developer", 98000)
	directAdd("Amelia", 47, "Finance Director", 162000)
	directAdd("James", 20, "Support Technician", 41000)
	directAdd("Harper", 39, "Scrum Master", 112000)
	directAdd("Benjamin", 55, "Chief Architect", 195000)
	directAdd("Evelyn", 23, "Content Strategist", 56000)
	directAdd("Alexander", 30, "Frontend Developer", 92000)
	directAdd("Abigail", 36, "Business Analyst", 87000)
	directAdd("Michael", 49, "Operations Manager", 134000)
	directAdd("Emily", 27, "Recruiter", 63000)
	directAdd("Daniel", 42, "Security Engineer", 141000)
	directAdd("Elizabeth", 25, "Data Scientist", 108000)
	directAdd("Henry", 61, "CEO", 320000)
	directAdd("Sofia", 32, "Mobile Developer", 101000)
	directAdd("Jackson", 21, "Junior Designer", 47000)
	directAdd("Aria", 44, "Legal Counsel", 149000)
	directAdd("Sebastian", 38, "Site Reliability Engineer", 126000)
	redesenharTabela()
}
