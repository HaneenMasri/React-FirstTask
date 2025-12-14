export default function BlogCard({ title, description, image }) //We pass title, description, and image as props
{
  return (
    <div className="blog-item">

      {/* Card image */}
      <div className="img" style={{ backgroundImage: `url(${image})` }}></div>
      
      {/* Card title */}
      <h3>{title}</h3>

      {/* Card description */}
      <p>{description}</p>
    </div>
  );
}
//Each card can display different content without repeating code.