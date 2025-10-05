//Variaves (cotação do dia) do valor das moedas
const USD = 5.34
const CAD = 3.83
const EUR = 6.27
const GBP = 7.24

// Obtendo, do html, os elementos para usar no js
const form= document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")


//Manipulando o input amount para receber apenas numeros
amount.addEventListener ("input", () => {
const hasCharactersRegex= /\D+/g
amount.value = amount.value.replace(hasCharactersRegex, "")
})

// Capturando o evento de submit do form
form.onsubmit = (event) =>{
event.preventDefault()

//usamos o switch para ver qual a moeda selecionada pelo usuário
switch(currency.value){
  case "USD":
    convertCurrency(amount.value, USD, "US$")
    break
  case "CAD":
    convertCurrency(amount.value, CAD, "CA$")
    break
  case "EUR":
    convertCurrency(amount.value, EUR, "€")
    break 
  case "GBP":
    convertCurrency(amount.value, GBP, "£")
    break 
}}

// Criar a função para converter a moeda. 
function convertCurrency(amount, price, symbol){
  try {
    //exibindo a cotação da moeda selecionada (no footer)
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`

    //calcula o total
    let total = amount * price

    //garantir que o total sejam apenas numero
    if(isNaN (total)){
      return alert ("Digite apenas numeros")  
    }
    //formatar o valor 
    total = formatCurrencyBRL(total).replace("R$", "")

    //exibir o resultado total com interpolação
    result.textContent =`${total} Reais`,

    //aplica a classe que exibe o footer
   footer.classList.add("show-result")
 
  } catch (error) {
    console.log(error)
    //remove a classe do footer, removendo ele da tela
    footer.classList.remove("show-result")
    alert:("Não foi possível realizar esta operação. Tente novamente mais tarde.")
  }
}

//Formata a moeda em R$
function formatCurrencyBRL(value){
  //converte para NUMERO para utilizar o toLocaleString para formatar no padrão BRL
return Number(value).toLocaleString("pt-BR", {
  style: "currency",
  currency: "BRL"
})
}

