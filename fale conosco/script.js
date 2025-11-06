document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector.(form-CSSContainerRule.form)
    const statusMessage = document.querySelector(".status-message");
    

   if (form && statusMessage) { 
        form.addEventListener("submit", (event) => {
            event.preventDefault();

            const nome=nome.querySelector("nome").value.trim;
            const email=form.querySelector("email").value.trim;
            const mensagem=form.querySelector("mensagem").value.trim;
        }
        
            
            
            if (nome === "" || email === "" || mensagem === "") {
                statusMessage.innerHTML = '<p class="error">Por favor, preencha todos os campos.</p>';
                
            else {
                statusMessage.innerHTML = '<p class="success">Mensagem enviada com sucesso!</p>';   

                return;
            }
        }
    }
}