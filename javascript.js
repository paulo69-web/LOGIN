function fazerLogin() {
    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;
    let mensagem = document.getElementById("mensagem");

    // Verifica campos vazios
    if (usuario === "" || senha === "") {
        mensagem.textContent = "Preencha todos os campos!";
        return;
    }

    // Verifica credenciais
    if (usuario === "admin" && senha === "123") {
        mensagem.style.color = "green";
        mensagem.textContent = "Login realizado com sucesso!";

        // Redireciona para a galeria
        setTimeout(() => {
            window.location.href = "webgallery.html";
        }, 1000);
    } else {
        mensagem.textContent = "Usuário ou senha inválidos!";
    }
}
