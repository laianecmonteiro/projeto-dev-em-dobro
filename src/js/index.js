document.addEventListener("DOMContentLoaded", function () {

    //OBJETIVO:
    //Enviar um texto de um formulário para a API do n8n e exibir o resultado. O código HTML/CSS e colocar no fundo da tela do site.

    // PASSOS:
    // 1. No JavaSript, pegar o evento de submit do formulário para evitar o carregamento da página.
    const form = document.querySelector(".form-group");
    const input = document.getElementById("description");

    form.addEventListener("submit", function (event) {
        event.preventDefault(); // Evita o recarregamento da página ao enviar o formulário.


        // 2. Obter o valor digitado pelo usuário no campo de texto.

        const description = input.value.trim(); // trim: método para remover espaços em branco no início e no final do texto.

        if (!description) {
            return;
        }

        setLoading(true); // Chama a função para exibir o indicador de carregamento.

        // 4. Fazer uma requisição HTTP (POST) para a API do n8n, enviando o texto do formulário no corpo da requisição em formato JSON. 
        const response = fetch("https://lcmont.app.n8n.cloud/webhook-test/fundo-magico", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({description})
        });
    });

    // 3. Exibir um indicador de carregamento enquanto a requisição está sendo processada.
    /* Criar uma função só para isso.*/
    function setLoading(isLoading) {
        const button = document.getElementById("btn-text")

        if (isLoading) {
            button.innerHTML = "Gerando Background..."; // Altera o texto do botão para indicar que está carregando.
        } else {
            button.innerHTML = "Gerar Background Mágico"; // Restaura o texto original do botão.
        }
    }


    // 5. Receber a resposta da API do n8n (esperando um JSON com o código HTML/CSS do background).
    // 6. Se a resposta for válida, exibir o código HTML/CSS retornado na tela:
    //       - Mostrar o HTML e o CSS gerado em uma área de preview.
    //       - Inserir o CSS retornado dinamicamente na página para aplicar o background.
    // 7. Remover o indicador de carregamento após o recebimento da resposta. */







})
