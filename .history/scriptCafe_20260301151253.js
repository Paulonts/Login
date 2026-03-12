function redirecionar(event) {
    // Impede o envio real do formulário para que o redirecionamento funcione
    event.preventDefault(); 
    
    // Redireciona para a nova página
    window.location.href = "indexCopy.html";
}