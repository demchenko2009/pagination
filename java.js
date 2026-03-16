const API_KEY = '18188357-f4f7227fb1d75633c3fc75085'
let page = 1
const per_page = 9
const listEl = document.querySelector(".list")
const butRef = document.querySelector(".button")
let totalLoaded = 0
const MAX_IMAGES = 100


fetch(`https://pixabay.com/api/?key=${API_KEY}&page=${page}&per_page=${per_page}`).then((res) => res.json()).then((res) => console.log(res))


function getPicturesApi() {
    return fetch(`https://pixabay.com/api/?key=${API_KEY}&page=${page}&per_page=${per_page}&orientation=horizontal`).then((res) => res.json())
}

getPicturesApi().then((res) => createImages(res.hits));

function createImages(array) {
    const item = array.map(({largeImageURL, tags}) => {
        return `<li class="item">
        <img src="${largeImageURL}"  alt="${tags}" class="img">
        </li>`
    }).join("")
    listEl.insertAdjacentHTML("beforeend", item)
    totalLoaded += array.length
}

butRef.addEventListener("click", onClick) 

function onClick() {
    if (totalLoaded >= MAX_IMAGES) {
        butRef.textContent = "End"
        butRef.disabled = true
        return
    }

    page += 1
    getPicturesApi().then((res) => {
        createImages(res.hits)

        if (totalLoaded >= MAX_IMAGES) {
            butRef.textContent = "End"
            butRef.disabled = true
        }
    })
}