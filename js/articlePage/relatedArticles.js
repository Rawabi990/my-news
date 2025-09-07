const relatedArticles = `
<a href="" class="article-link">
        <img src="" alt="...">
        <div class="article-text mt-3">
            <span class="article-category">
                                                
            </span>
            <h5 class="article-title">
                                              
            </h5>
        </div>
    </a>
`

class RelatedArticles extends HTMLElement {
    constructor() {
        super()
    }

    connectedCallback() {
        this.innerHTML = relatedArticles

        this.querySelector('a').setAttribute('href', this.getAttribute('link'))
        this.querySelector('img').setAttribute('src', this.getAttribute('img_uri'))
        this.querySelector('span').innerText = this.getAttribute('category')
        this.querySelector('h5').innerText = this.getAttribute('title')
        
    }
}

window.customElements.define('related-articles', RelatedArticles)