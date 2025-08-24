import image from '../assets/download.jpeg'
const NewsItem = ({title, description, src, url}) => {
  return (
    <div
      className="card bg-dark text-light mb-3 px-2 py-2 d-flex flex-column"
      style={{maxWidth:"345px", height:"420px"}}
    >
      <img
        src={src ? src : image}
        style={{height:"200px", width:"100%", objectFit:"cover"}}
        className="card-img-top"
        alt="news"
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{title ? title.slice(0,50) : "No Title"}</h5>
        <p className="card-text" style={{flex: 1}}>{description ? description.slice(0,90) : "News not available"}</p>
        <a href={url} className="btn btn-primary mt-auto" target="_blank" rel="noopener noreferrer">Read More</a>
      </div>
    </div>
  )
}

export default NewsItem