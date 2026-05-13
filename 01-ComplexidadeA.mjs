    /* 0(1), porque a operação de acesso ao primeiro 
    elemento do array é feita em tempo constante, 
    independente do tamanho do array
    */
    const array = [5,6,7,8,9,2,3,4]
    function example01(array){
        const inicio = performance.now() //Inicia a contagem de tempo para verificação de desempenho
        if(array.length === 0) return null
        const elemento = array[3]
        const fim = performance.now() //Finaliza a contagem

        const memoriaPilhaMB = (array.length * 4) / (1024 * 1024) // converte o tamanho do arra em MB (Cada inteiro equivale a 4MB)
        
        let memoriaTotalMB = "N/A"
        if(typeof process !== "undefined" && process.memoryUsage){
            memoriaTotalMB = process.memoryUsage().heapUsed / 1024 / 1024
        } 
        console.clear()
        console.log(" --- Análise de complexidade Interativa O(1) --- ")
        console.log("Tamanho de entrada: " + array.length)
        console.log("Resultado: " + elemento)
        console.log("Tempo de execução: ", fim - inicio ,"Ms")
        console.log("Memória estimada da pilha de chamadas: " + memoriaPilhaMB + "Mb")
        console.log("Memporia total usada pelo processo: ", 
            typeof memoriaTotalMB === "number" ? memoriaTotalMB.toFixed(6) + "Mb" : memoriaTotalMB
        )
    }
    //example01(array)

    /* 
        0(log n), porque a cada iteração, o valor de I é multiplicado 
        por 2, o que significa que o número de iterações necessárias 
        para que i atinja "n" é logarítimico em relação a "n"
    */

    function exampleLogN(n){
        let i = 1
        while(i < n){
            console.log(i)
            i *= 2
        }
    }
    //exampleLogN(10)

    /*O(n), porque a função percorre todos os elementos do array uma vez
    realizando uma operação constante para cada elemento */
    function exampleOn(array){
        for(let i = 0; i < array.length; i++){
            console.log(array[i])
        }
    }
    exampleOn(array)

    /* 
    O (n log n)
    */
   function exemploNlogN(array){
    array.sort()
    for(let i = 0; i< array.length; i++){
        console.log(array[i])
    }
   }
//const array = [5,6,7,8,9,2,3,4]
exemploNlog(array)