function baixar(numero,cvv,senha){
    if(cvv.length==3){
        return `N: ${numero}, CVV:${cvv}, senha:${senha}`;
    }
    return "Dados inválidos";
}