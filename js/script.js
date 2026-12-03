
document.addEventListener("DOMContentLoaded", function () {

  // ===== FILTRO DO CATÁLOGO =====

  const botoesFiltro = document.querySelectorAll(".filtro");
  const cards = document.querySelectorAll(".card");

  botoesFiltro.forEach(function (botao) {

    botao.addEventListener("click", function () {

      const filtro = botao.dataset.filtro;

      cards.forEach(function (card) {

        const mostrar =
          filtro === "todos" ||
          card.dataset.categoria === filtro;

        card.hidden = !mostrar;
        card.style.display = mostrar ? "" : "none";

      });

      // Destaca o botão selecionado
      botoesFiltro.forEach(function (b) {

        b.classList.remove("ativo");
        b.setAttribute("aria-pressed", "false");

      });

      botao.classList.add("ativo");
      botao.setAttribute("aria-pressed", "true");

    });

  });


  // ===== VALIDAÇÃO DO FORMULÁRIO =====

  const MIN_NOME = 3;
  const MIN_MENSAGEM = 10;

  const form = document.getElementById("form-contato");

  if (!form) return;

  const campoNome = document.getElementById("nome");
  const campoTelefone = document.getElementById("telefone");

  // No HTML atual, o campo está identificado como "pedido"
  const campoMensagem = document.getElementById("pedido");

  const confirmacao = document.getElementById("confirmacao");


  // Exibe as mensagens de erro
  function mostrarErro(campo, idErro, texto) {

    const elementoErro = document.getElementById(idErro);

    elementoErro.textContent = texto;

    if (texto === "") {

      campo.classList.remove("campo-erro");
      campo.removeAttribute("aria-invalid");

    } else {

      campo.classList.add("campo-erro");
      campo.setAttribute("aria-invalid", "true");

    }

  }


  // Verifica os campos quando o formulário é enviado
  form.addEventListener("submit", function (evento) {

    evento.preventDefault();

    let valido = true;

    confirmacao.textContent = "";


    // VALIDAÇÃO DO NOME

    if (campoNome.value.trim().length < MIN_NOME) {

      mostrarErro(
        campoNome,
        "erro-nome",
        "Informe seu nome, com pelo menos 3 letras."
      );

      valido = false;

    } else {

      mostrarErro(campoNome, "erro-nome", "");

    }


    // VALIDAÇÃO DO TELEFONE

    const numeros = campoTelefone.value.replace(/\D/g, "");

    if (numeros.length < 10 || numeros.length > 11) {

      mostrarErro(
        campoTelefone,
        "erro-telefone",
        "Informe o telefone com DDD, por exemplo (71) 99999-9999."
      );

      valido = false;

    } else {

      mostrarErro(campoTelefone, "erro-telefone", "");

    }


    // VALIDAÇÃO DA MENSAGEM

    if (campoMensagem.value.trim().length < MIN_MENSAGEM) {

      mostrarErro(
        campoMensagem,
        "erro-pedido",
        "Escreva sua mensagem com pelo menos 10 caracteres."
      );

      valido = false;

    } else {

      mostrarErro(campoMensagem, "erro-pedido", "");

    }


    // RESULTADO DA VALIDAÇÃO

    if (valido) {

      confirmacao.textContent =
        "Mensagem recebida, " +
        campoNome.value.trim() +
        "! Vamos responder pelo WhatsApp.";

      form.reset();

    } else {

      confirmacao.textContent =
        "Verifique os campos destacados e tente novamente.";

    }

  });

});
