import {API_URL} from './../urls.js'

async function articleCardFetch() {
    let res = await fetch(API_URL + 'search-article')
    let data = await res.json()
    console.log(data);
    
    data.map(article => {
        const articleCard = document.createElement('search-articles')

        articleCard.setAttribute('link', article.link)
        articleCard.setAttribute('img_uri', article.img_uri)
        articleCard.setAttribute('title', article.title)
        articleCard.setAttribute('paragraph', article.paragraph)
        articleCard.setAttribute('date', moment(parseInt(article.date)).format('dddd') + '، ' + moment(parseInt(article.date)).format('LL'))

        document.getElementById('search-articles').append(articleCard)
    })

}

articleCardFetch();