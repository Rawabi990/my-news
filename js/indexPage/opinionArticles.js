const opinions = `
<a href="">
    <div class="opinions-card">
        <h5></h5>
            <div class="user-info">
                <img src="" alt="">
                <span></span>
            </div>
    </div>
</a>
`

class OpinionArticles extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = opinions;
        
        this.querySelector('span').innerText = this.getAttribute('user_name')
        this.querySelector('h5').innerText = this.getAttribute('text')
        this.querySelector('a').setAttribute('href',this.getAttribute('href'))
        this.querySelector('img').setAttribute('src',this.getAttribute('src'))
    }
}
window.customElements.define('opinion-articles', OpinionArticles);
document.querySelectorAll('opinion-articles').forEach(item => {
    item.outerHTML = item.innerHTML
})