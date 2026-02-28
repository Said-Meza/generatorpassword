const c = console.log;
let typecaracteres= [], longitud=10;

 const letter = {
        lowercase: "abcdefghijklmnopqrstuvwxyz",
        uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
        number: "0123456789",
        symbols: "!@#$%^&*()_+[]{}<>?"
    };

const mensaje = document.querySelector(".mensaje_copiado");
const longitudpass = document.querySelector(".pass_number");
const dificultad = document.querySelector(".level_type");


document.addEventListener("click", (e) => {

  if (
    e.target.matches(".password_figure") ||
    e.target.matches(".password_img")
  ) {
   showmessagecopy()
  }


});

document.addEventListener("change",(e)=>{
     if (e.target.matches(".range_pass")){
            e.preventDefault()
            longitud = document.querySelector(".range_pass").value
        } 
        longitudpass.textContent=longitud
        
})

document.addEventListener("submit", (e)=>{
    e.preventDefault()

    typecaracteres=[]
 
     const seleccionados = document.querySelectorAll('input[name="caracter"]:checked');

     seleccionados.forEach(check => {
        typecaracteres.push(check.value);
    }); 

  changepasswordfrontend(generetorpassword(typecaracteres,longitud))

  lines(longitud)

})

 const lines = (longitud) =>{

     document.querySelector(".lines").innerHTML=""

    const lines = document.querySelector(".lines")

    if(longitud >=15){
       
            for (let i = 0; i < 4; i++) {

                 const $div=document.createElement("div")
                  $div.classList.add("line","line_color")
                    lines.appendChild($div)
                    dificultad.textContent="leyend"
                
            } 

    }
    
    if(longitud >=10 && longitud <=15){

        document.querySelector(".lines").innerHTML=""
        const lines = document.querySelector(".lines")

        for (let i = 0; i < 3; i++) {

                 const $div=document.createElement("div")
                  $div.classList.add("line","line_color")
                    lines.appendChild($div)
                
            } 
             const $div=document.createElement("div")
                  $div.classList.add("line","line_border")
                    lines.appendChild($div)
                    dificultad.textContent="HARD"
    }
    if(longitud >=5 && longitud <=10){

        document.querySelector(".lines").innerHTML=""
        const lines = document.querySelector(".lines")

        for (let i = 0; i < 2; i++) {

                 const $div=document.createElement("div")
                  $div.classList.add("line","line_color")
                    lines.appendChild($div)
                
            } 
            for (let i = 0; i < 2; i++) {
             const $div=document.createElement("div")
                  $div.classList.add("line","line_border")
                    lines.appendChild($div)
            }
            dificultad.textContent="medium"
    }
    if(longitud >=1 && longitud <=5){

        document.querySelector(".lines").innerHTML=""
        const lines = document.querySelector(".lines")

        for (let i = 0; i < 1; i++) {

                 const $div=document.createElement("div")
                  $div.classList.add("line","line_color")
                    lines.appendChild($div)
                
            } 
            for (let i = 0; i < 3; i++) {
             const $div=document.createElement("div")
                  $div.classList.add("line","line_border")
                    lines.appendChild($div)
            }
            dificultad.textContent="easy"
    }

    

 }


 const changepasswordfrontend = (password) =>{

     document.querySelector(".Password").textContent=password

 }

const generetorpassword=(seguridad , longitudpass)=>{

    let allcaracteres="";

     seguridad.forEach(tipo => {
        if(letter[tipo]){
            allcaracteres += letter[tipo];
        }
        
    });

    let password = "";

    for(let i = 0; i < longitudpass; i++){
        const randomIndex = Math.floor(Math.random() * allcaracteres.length);
        password += allcaracteres[randomIndex];
    }

    

  return password

}



const showmessagecopy=() => {
     const texto = document.querySelector(".Password").textContent;

    navigator.clipboard
      .writeText(texto)
      .then(() => {
        mensaje.classList.add("activo");
        setTimeout(() => {
          mensaje.classList.remove("activo");
        }, 1000);

        console.log("Copiado al portapapeles ✅");
      })
      .catch((err) => {
        console.error("Error al copiar", err);
      });
}

