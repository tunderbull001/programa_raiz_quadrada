const frm = document.querySelector ("form")
const resp1 = document.querySelector ("#outResp1")

frm.addEventListener ("submit", (e) => {
    const radicando = Number(frm.inRadicando.value)
    const raiz = Math.sqrt (radicando)

    if (Number.isInteger(raiz)) {
        resp1.innerText = `A raiz quadrada de ${radicando} é ${raiz}`
        resp1.style.color = "green"
        
    }else {
        resp1.innerText = `Erro! Não há raiz exata para ${radicando}.`
        resp1.style.color = "red"
    }
    
    e.preventDefault()
})
    
