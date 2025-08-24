import { useEffect, useState } from "react";
import NewsItem from "./NewsItem";

const NewsBoard = ({category}) => {

    const [articles, setArticles] = useState([]);
    useEffect(() => {
        let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`;
        fetch(url)
         .then(response => response.json())
        .then(data => {
            console.log("API response:", data);
            setArticles(data.articles || []);
        })
        .catch(err => console.error("Fetch error:", err));
    }, [category]);

    return (
    <div>
        <h2 className="text-center">Latest <span className="badge bg-danger">News</span></h2>
        <div className="container">
            <div className="row">
                {articles.map((news, index) => (
                    <div className="col-md-3 mb-4" key={index}>
                        <NewsItem
                            title={news.title}
                            description={news.description}
                            src={news.urlToImage}
                            url={news.url}
                        />
                    </div>
                ))}
            </div>
        </div>
    </div>
);
}

export default NewsBoard