function tocaSom(idElementoaudio){
    const elemento = document.querySelector(idElemntoaudio);
    if(elemento&&elemento.localName==='áudio'){
        elemento.play();
        }else{
            console.log('Elemento nãoencontradoouseletorinvalido');
        }
        }
        constlistaDeTeclas = document.querySelectorAll(".tecla");
        for(letcontador = 0;contador<listaDeteclas.length;contador++){
            consttecla = listaDeteclas[contador];
            constefeito = tecla.classList[1];
            costidAudio = '#som_${efeito}';
            tecla.onclick = function(){
                tocaSom(idAudio);
        }   
         tecla.onkeydown = function(evento){
            if(evento.code ==='Space')
                tecla.classList.add('àtiva');
        }   
    }
        tecla.onkeydown=function(evento){
            if(evento.code===`Enter`)
                tecla.classList.add('àtiva');
        }
