import { API_URL } from "../urls.js";

async function articleBodyFetch() {
    let res = await fetch(API_URL + 'articles')
    let data = await res.json();
    console.log(data);

    
        const articleHeader = document.createElement('article-header')

        articleHeader.setAttribute('category', data.category)
        articleHeader.setAttribute('subject', data.subject)
        articleHeader.setAttribute('title', data.title)

        document.getElementById('article-header').append(articleHeader)

        const articleBodyHeader = document.createElement('article-body-header')

        articleBodyHeader.setAttribute('src', data.img_uri)
        articleBodyHeader.setAttribute('subtitle', data.subtitle)
        articleBodyHeader.setAttribute('date', moment(data.date).format('dddd') + '، ' + moment(data.date).format('L'))

        document.getElementById("article-body-header").append(articleBodyHeader)

        const articleBody = document.createElement('article-body')

        articleBody.setAttribute('article_part_1', data.article_part_1)
        articleBody.setAttribute('article_part_2', data.article_part_1)

        document.getElementById('article-body').append(articleBody)

        data.keywords.map(keyword => {
            const element = document.createElement('span')
            element.classList.add('keyword', 'me-3')
            element.innerText = keyword
            document.getElementById('keywords').append(element)
        })

        data.comments.map(comment => {
            const commentCard = document.createElement('comment-cards')

            commentCard.setAttribute('user_img', comment.user_img)
            commentCard.setAttribute('user_name', comment.user_name)
            commentCard.setAttribute('commentText', comment.text)

            document.getElementById('comment-cards').append(commentCard)
        })

        data.related_articles.map(article => {
            const relatedArticles = document.createElement('related-articles');

            relatedArticles.setAttribute('img_uri', article.img_uri)
            relatedArticles.setAttribute('title', article.title)
            relatedArticles.setAttribute('category', article.category)
            relatedArticles.setAttribute('link', article.link)
            relatedArticles.classList.add('col-sm-4')

            document.getElementById('related-articles').append(relatedArticles)
        })
}

async function suggestedArticleFetch() {
    let res = await fetch(API_URL + 'suggested-articles')
    let data = await res.json()
    console.log(data);

    data.map(article => {
        const suggestedArticle = document.createElement('suggested-article')

        suggestedArticle.setAttribute('link', article.link)
        suggestedArticle.setAttribute('img_uri', article.img_uri)
        suggestedArticle.setAttribute('title', article.title)

        document.getElementById('stories').append(suggestedArticle)
    })
}

async function mostReadArticlesFetch() {
    let res = await fetch(API_URL + 'most-read')
    let data = await res.json()
    console.log(data);

    data.map(article => {
        const mostReadArticles = document.createElement('most-read')

        mostReadArticles.setAttribute('img_uri', article.img_uri)
        mostReadArticles.setAttribute('link', article.link)
        mostReadArticles.setAttribute('title', article.title)
        mostReadArticles.setAttribute('date', moment(data.date).format('LL'))

        document.getElementById('most-read').append(mostReadArticles)
    })
}
articleBodyFetch();
suggestedArticleFetch();
mostReadArticlesFetch(); 