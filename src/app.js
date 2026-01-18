const API_KEY = "54251372-213b0855668bc459bc7284385";
let page = 1
const per_page = 9
const listEl = document.querySelector(".list");
const btnEl = document.querySelector(".btn");

// fetch(`https://pixabay.com/api/?key=${API_KEY}&page=${page}&per_page=${per_page}`).then((res) => res.json()).then((res) => console.log(res))

function getPicturesApi(params){
    return fetch(`https://pixabay.com/api/?key=${API_KEY}&page=${page}&per_page=${per_page}&orientation=horizontal`).then((res) => res.json())
}

getPicturesApi().then((res) => createImages(res.hits))

function createImages(array){
    const item = array.map(({largeImageURL, tags}) => {
        return `<li class="item">
    <img src="${largeImageURL}" alt="${tags}" class="img">
</li>`
    }).join("")
    listEl.insertAdjacentHTML("beforeend", item)
}

btnEl.addEventListener("click", onClick)

function onClick(){
    page += 1
    getPicturesApi().then((res) => {
        if(res.hits.length === 0){
            btnEl.style.display = "none"
            return
        }
        createImages(res.hits)
    })
}

