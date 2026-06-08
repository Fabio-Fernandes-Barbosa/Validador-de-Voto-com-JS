



function verificarIdade() {
    var idade = document.getElementById("idade").value 

    if(idade === "" || idade < 0) {
        alert("Digite uma idade válida.")
    }else{
        if(idade <= 17) {
            alert("Você ainda não pode votar.")
        }else{
            alert("Você já pode votar.")
        }
    }
}