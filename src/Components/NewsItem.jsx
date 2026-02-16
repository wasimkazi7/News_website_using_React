
import image from "../assets/news.jpg"

const NewsItem = ({title,description,url,imageUrl}) => {
  return (
    <>
        <div className="card bg-dark text-white mb-3 d-inline-block my-3 mx-3 px-2 py-2 " style={{width: "18rem"}}>
            <img src={imageUrl?imageUrl:image} style={{height: "200px",width: "100%",objectFit: "cover"}}className="card-img-top" alt="..."/>
            <div className="card-body">
                <h5 className="card-title">{title.slice(0,50)}...</h5>
                <p className="card-text">{description?description.slice(0,100):"No description available"}...</p>
                <a href={url} className="btn btn-primary">Read More</a>
            </div>
        </div>
    </>
  )
}

export default NewsItem 