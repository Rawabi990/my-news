const articleCard = `
<div class="article-card">
    <a href="" class="article-link">
        <div class="row">
            <div class="col-md-4">
                <img src="" alt="...">
            </div>
            <div class="col-md-8">
                <h4>  </h4>
                <p>

                </p>
                <time datetime=""> </time>
            </div>
        </div>
    </a>
</div>
`

class ArticleCard extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = articleCard 

        this.querySelector('a').setAttribute('href', this.getAttribute('link'))
        this.querySelector('img').setAttribute('src', this.getAttribute('img_uri'))
        this.querySelector('h4').innerText = this.getAttribute('title')
        this.querySelector('p').innerText = this.getAttribute('paragraph')
        this.querySelector('time').innerHTML = this.getAttribute('date')
        this.querySelector('date').setAttribute('datetime', this.getAttribute('date'))
    }
}

window.customElements.define('search-articles', ArticleCard)