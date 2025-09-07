const mostReadArticles = `
<a href="" class="article-link">
    <div class="most-read-article">
        <img src="" alt="...">
        <div class="most-read-text">
            <h4 class="article-title">

            </h4>
            <time datetime=""></time>
        </div>
    </div>
</a>
`
class MostReadArticles extends HTMLElement {
    constructor() {
        super()
    }

    connectedCallback() {
        this.innerHTML = mostReadArticles

        this.querySelector('a').setAttribute('href', this.getAttribute('link'))
        this.querySelector('img').setAttribute('src', this.getAttribute('img_uri'))
        this.querySelector('h4').innerText = this.getAttribute('title')
        this.querySelector('time').innerHTML = this.getAttribute('date')
        this.querySelector('time').setAttribute('date', this.getAttribute('date'))
    }
}

window.customElements.define('most-read', MostReadArticles)