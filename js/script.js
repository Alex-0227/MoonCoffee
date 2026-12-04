// No momento em que a pagina abrir, serão
// executado os comandos a seguir:
// vamos adicionar um evento a janela do navegador.
// que irá observar a rolagem da página.


document.body.style.backgroundImage="url(../img/star.png)";
window.addEventListener("scroll",()=>{
    let pos = window.scrollY;
    console.log(pos);
    if(pos < 1618){
        document.body.style.backgroundImage="url(../img/star.png)";
    }
    else if(pos < 3300){
        document.body.style.backgroundImage="url(../img/star1.png)";
    }
        else if(pos < 4900){
        document.body.style.backgroundImage="url(../img/star2.png)";
        }

          else if(pos < 6435){
        document.body.style.backgroundImage="url(../img/star3.png)";
        }

        else{
            document.body.style.backgroundImage="url(../img/star4.png)";
        }
})