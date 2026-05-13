const container = document.getElementById("container")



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

let grid = createGrid(16)
renderGrid(grid)