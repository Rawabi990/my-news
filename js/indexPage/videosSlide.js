const videos = `
<div class="">
    <a href="" class="article-link">
        <div class="slide-img">
            <img src="" alt="...">
            <i class="fa-solid fa-play"></i>
        </div>
        <div class="slide-text">
            <h5 class="article-title">

            </h5>
        </div>
    </a>
</div>
`

class VideosSlide extends HTMLElement {
    constructor() {
        super();
    }

    
    connectedCallback() {
        this.innerHTML = videos;

        this.classList.add("swiper-slide")
        this.querySelector('h5').innerText = this.getAttribute('title')
        this.querySelector('a').setAttribute('href',this.getAttribute('href'))
        this.querySelector('img').setAttribute('src',this.getAttribute('src'))
    }
}

window.customElements.define('videos-slide', VideosSlide);
