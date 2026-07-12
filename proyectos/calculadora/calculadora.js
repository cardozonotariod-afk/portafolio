function sumar(){
    let n1 = document.getElementById("n1").value;
    let n2 = document.getElementsByClassName("n2")[0].value;
    //console.log(n1);
    //alert(n1);

    let suma = parseInt(n1) + parseInt(n2);
    //console.log(suma);

    document.getElementById("result").value = suma;
}

function restar(){
    let n1 = document.getElementById("n1").value;
    let n2 = document.getElementsByClassName("n2")[0].value;
    //console.log(n1);
    //alert(n1);

    let resta = parseInt(n1) - parseInt(n2);
    //console.log(suma);

    document.getElementById("result").value = resta;
}

function multiplicar(){
    let n1 = document.getElementById("n1").value;
    let n2 = document.getElementsByClassName("n2")[0].value;
    //console.log(n1);
    //alert(n1);

    let multiplicar = parseInt(n1) * parseInt(n2);
    //console.log(suma);

    document.getElementById("result").value = multiplicar;
}

function dividir(){
     let n1 = document.getElementById("n1").value;
    let n2 = document.getElementsByClassName("n2")[0].value;
    //console.log(n1);
    //alert(n1);

    let dividir = parseInt(n1) / parseInt(n2);
    //console.log(suma);

    document.getElementById("result").value = dividir;
}