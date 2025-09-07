const suggestedArticle = `
<a href="" class="article-link">
    <div class="story-card mt-5">
        <div class="row">
            <div class="col-sm-4">
                <img src="" alt="...">
            </div>
            <div class="col-sm-8">
                <p></p>
            </div>
        </div>
    </div>
</a>
`

class SuggestedArticle extends HTMLElement {
    constructor() {
        super()
    }

    connectedCallback() {
        this.innerHTML = suggestedArticle; 

        this.querySelector('a').setAttribute('href', this.getAttribute('link'))
        this.querySelector('img').setAttribute('src', this.getAttribute('img_uri'))
        this.querySelector('p').innerText = this.getAttribute('title')
    }
}

window.customElements.define('suggested-article', SuggestedArticle)