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

/*************************
 * Manipulação da Tabela *
 *************************/

function redesenharTabela(){
	let tabelaContent = document.createElement("tbody")

	let tabelaHeader = document.createElement("tr")
	tabelaHeader.innerHTML = "<th>Nome</th>\n<th>Idade</th>\n<th>Cargo</th>\n<th>Salário</th>"
	tabelaContent.appendChild(tabelaHeader)

	for(let i = 0; i < funcionarios.length; i++){
		let tabelaLinha = document.createElement("tr")

		let tabelaLinhaNome = document.createElement("td")
		tabelaLinhaNome.innerHTML = funcionarios[i].nome

		let tabelaLinhaIdade = document.createElement("td")
		tabelaLinhaIdade.innerHTML = funcionarios[i].idade

		let tabelaLinhaCargo = document.createElement("td")
		tabelaLinhaCargo.innerHTML = funcionarios[i].cargo

		let tabelaLinhaSalario = document.createElement("td")
		tabelaLinhaSalario.innerHTML = funcionarios[i].salario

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
	redesenharTabela()
}

/********
 * Main *
 ********/
redesenharTabela()
