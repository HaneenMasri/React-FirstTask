import Header from "./Header";
import BlogGrid from "./BlogGrid";
import Footer from "./Footer";
import "./App.css";

export default function App() {
  return (
    <div>
      <Header />
      <div className="container">
        <h1 className="blog-title">BLOG</h1>
        <BlogGrid />
      </div>
      <Footer />
    </div>
  );
}
