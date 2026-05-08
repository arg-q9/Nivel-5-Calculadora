
let numeroActual = "";
let numeroAnterior = "";
let operador = "";

       const pantalla = document.querySelector(".pantalla");
       const boton = document.querySelectorAll(".botones button");

       function calcular(){
              const num1 = Number(numeroAnterior);
              const num2 = Number(numeroActual);

               if (operador === "+") return num1 + num2;
               if (operador === "-") return num1 - num2;
               if (operador === "*") return num1 * num2;
               if (operador === "/" && num2 === 0) {
                     return "error";
       }else{
              return num1/num2;
       }
       }
       boton.forEach(boton => {
              boton.addEventListener("click",function(){
                     const valor = boton.textContent;

                     if(valor === "C"){
                            numeroAnterior = "";
                            numeroActual = "";
                            operador = "";
                     }else if(valor === "="){
                            // @ts-ignore
                            numeroActual = calcular();

                     }else if (["+", "-", "*", "/"].includes(valor)) {
                           if (numeroAnterior !== "" && numeroActual !== "") {
       
        numeroAnterior = calcular(); 
        
    } else {
       
        numeroAnterior = numeroActual;
    }
    
    operador = valor;
    numeroActual = "";
                     }else{
                            numeroActual += valor;
                     }

                     pantalla.textContent = numeroActual || numeroAnterior;



              });

       });

     