
const form = document.querySelector("form");
const aside = document.querySelector("aside");
const tbody = document.querySelector("#resultado-corpo");
const btnReset = document.querySelector('button[type="reset"]');



const telefone = document.querySelector("#telefone");

telefone.addEventListener("input", function () {
    let valor = this.value;

    valor = valor.replace(/\D/g, "");
    valor = valor.slice(0, 11);

    if (valor.length > 6) {
        valor =
            "(" +
            valor.slice(0, 2) +
            ") " +
            valor.slice(2, 7) +
            "-" +
            valor.slice(7);
    } else if (valor.length > 2) {
        valor =
            "(" +
            valor.slice(0, 2) +
            ") " +
            valor.slice(2);
    } else if (valor.length > 0) {
        valor = "(" + valor;
    }

    this.value = valor;
});



form.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const dados = new FormData(form);


    const emailValor = (dados.get("email") || "").trim().toLowerCase();
    
    // Regex estrutural padrão
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    

    const dominiosValidos = ["gmail.com", "outlook.com", "hotmail.com", "yahoo.com", "icloud.com"];
    const dominioInformado = emailValor.split("@")[1];

    if (!emailRegex.test(emailValor) || !dominiosValidos.includes(dominioInformado)) {
        alert("Por favor, insira um e-mail válido de um provedor aceito (Gmail, Outlook, Hotmail, Yahoo ou iCloud).");
        return;
    }


    const dataBruta = dados.get("nascimento");
    if (!dataBruta) {
        alert("Por favor, insira sua data de nascimento.");
        return;
    }

    const dataNascimento = new Date(dataBruta + "T00:00:00");
    const dataHoje = new Date();
    
    dataHoje.setHours(0, 0, 0, 0);

    let idade = dataHoje.getFullYear() - dataNascimento.getFullYear();
    const mesDiferenca = dataHoje.getMonth() - dataNascimento.getMonth();
    if (mesDiferenca < 0 || (mesDiferenca === 0 && dataHoje.getDate() < dataNascimento.getDate())) {
        idade--;
    }

    if (idade < 18) {
        alert("Cadastro inválido. O usuário deve ser maior de 18 anos.");
        return;
    }

    if (idade > 130) {
        alert("Por favor, insira uma data de nascimento válida (limite máximo de 130 anos).");
        return;
    }


    let dataFormatada = "—";
    if (dataBruta) {
        const [ano, mes, dia] = dataBruta.split("-");
        dataFormatada = `${dia}/${mes}/${ano}`;
    }


    const origens = {
        "amigos": "Amigos",
        "redes-sociais": "Redes sociais",
        "anuncio": "Anúncio",
        "outros": "Outros"
    };
    const origemValor = dados.get("origem");
    const origemExibicao = origens[origemValor] || "—";

    const campos = [
        {
            label: "Nome",
            valor: (dados.get("nome") || "").trim() + " " + (dados.get("sobrenome") || "").trim()
        },
        {
            label: "E-mail",
            valor: emailValor
        },
        {
            label: "Telefone",
            valor: dados.get("telefone") || "—"
        },
        {
            label: "Data de Nascimento",
            valor: dataFormatada
        },
        {
            label: "Onde nos conheceu",
            valor: origemExibicao
        },
        {
            label: "Mensagem",
            valor: dados.get("mensagem") || "—"
        }
    ];



    tbody.innerHTML = "";

    campos.forEach(function (campo) {
        tbody.innerHTML += `
            <tr>
                <td>${campo.label}</td>
                <td>${campo.valor}</td>
            </tr>
        `;
    });



    aside.setAttribute("aria-hidden", "false");



    const botaoAntigo = aside.querySelector("#btn-confirmar-final");
    if (botaoAntigo) {
        botaoAntigo.remove();
    }


    const btnConfirmar = document.createElement("button");
    btnConfirmar.id = "btn-confirmar-final";
    btnConfirmar.textContent = "Confirmar Dados";
    btnConfirmar.style.marginTop = "15px";
    btnConfirmar.style.width = "100%";
    btnConfirmar.style.padding = "10px";
    btnConfirmar.style.cursor = "pointer";


    btnConfirmar.addEventListener("click", function() {
        alert("Dados enviados com sucesso!");
        form.reset();
        aside.setAttribute("aria-hidden", "true");
        tbody.innerHTML = "";
        this.remove();
    });


    aside.appendChild(btnConfirmar);
});



const campoNascimento = document.querySelector("#nascimento");

campoNascimento.addEventListener("click", function () {
    this.showPicker(); 
});



btnReset.addEventListener("click", function () {
    aside.setAttribute("aria-hidden", "true");
    tbody.innerHTML = "";
    
    // Remove o botão de confirmação se o formulário for limpo
    const botaoAntigo = aside.querySelector("#btn-confirmar-final");
    if (botaoAntigo) {
        botaoAntigo.remove();
    }
});