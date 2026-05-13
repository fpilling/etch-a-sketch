const container = document.getElementById("container")

let grid = createGrid(16)
renderGrid(grid)
checkSquares()



function createGrid(size){
    let gridHtml = ""
    for(let i = 0; i < size; i++){
        gridHtml += `<div class="div-row">`
        for(let j = 0; j < size; j++){
            gridHtml += `<div class="div-col"></div>`
        }
        gridHtml += `</div>`
    }
    return gridHtml
}

function renderGrid(html){
    container.innerHTML = html
}

function checkSquares(){
    const squares = document.querySelectorAll(".div-col")
    squares.forEach(square => {
        square.addEventListener('mouseenter', ()=>{
            square.classList.add("black")
        })
    })


}



