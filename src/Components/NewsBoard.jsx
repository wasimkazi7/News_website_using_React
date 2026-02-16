import { useState } from "react";
import { useEffect } from "react";
import NewsItem from "./NewsItem";
const NewsBoard = ({category}) => {
  const[articles, setArticles] = useState([]);

  useEffect(() => {
    const url = `https://newsdata.io/api/1/latest?apikey=${import.meta.env.VITE_NEWS_API_KEY}&country=in&category=${category}`;
    fetch(url)
    .then(response => response.json())
    .then(data => {
  if (data.status === "success" && Array.isArray(data.results)) {
    setArticles(data.results);
  } else {
    setArticles([]);
  }
});  
  },[category])
  
    return (
      <div>
          <h2 className='text-center'>Latest <span>News</span></h2>
          {articles.map((article,index) => {
              return <NewsItem key={index} title={article.title} description={article.description} url={article.link} imageUrl={article.image_url}/>
          })}
      </div>
    )
}

export default NewsBoard   