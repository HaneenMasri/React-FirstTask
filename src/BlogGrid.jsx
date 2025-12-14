import React from "react";
import BlogCard from "./BlogCard";

const blogs = [
  {
    title: "Artificial Intelligence",
    description: "AI is revolutionizing the way computers solve problems and make decisions.",
    image: "https://media.istockphoto.com/id/2195607659/photo/ai-artificial-intelligence-technology-for-data-analysis-research-planning-and-work-generate.jpg?s=2048x2048&w=is&k=20&c=GHw-EGYfZ2_bVCHH_hPLyKhF5zJmNI5XpSNtzpuCvEU="
  },
  {
    title: "IoT Applications",
    description: "Internet of Things connects devices to automate and monitor daily tasks efficiently.",
    image: "https://media.istockphoto.com/id/1171902434/photo/smart-industry-control-concept.jpg?s=2048x2048&w=is&k=20&c=1xKarGfePVHAmR0YMFKMO4KPC10fr2WquCPo3tebRS4="
  },
  { title: "Robotics",
     description: "Robotics combines hardware and software to create machines that perform human tasks.",
      image: "https://images.freeimages.com/images/large-previews/7cd/robot-apprentice-1195330.jpg?fmt=webp&h=350" },

       { title: "Programming Skills", 
        description: "Learning languages like Python and C++ is key to building software and algorithms.",
         image: "https://images.freeimages.com/images/large-previews/f3e/the-source-1464380.jpg?fmt=webp&h=350" },
         
         { title: "Cybersecurity",
           description: "Protecting data and networks is essential in today's connected world.",
            image: "https://media.istockphoto.com/id/2233856962/photo/protecting-herself-from-cyber-attacks-and-personal-data-portection-data-access-network.jpg?s=2048x2048&w=is&k=20&c=9lPIrqK69xtVtq40jmtj25Vw4JUGpK_LgQdOphDdDVs=" }, 
            
            { title: "Smart Devices",
               description: "Smart devices integrate sensors and software to enhance everyday life experiences.",
                image: "https://media.istockphoto.com/id/1249397645/photo/man-uses-a-mobile-phone-with-smart-home-app-in-modern-living-room.jpg?s=2048x2048&w=is&k=20&c=3C3Y5PMYcUGSf2zf1PwOPrXoF-2yX5hk0MAYi8rdZwM=" }
];

export default function BlogGrid() {
  // create an empty array to store JSX elements
  const blogCards = [];

  // loop through blogs and create BlogCard for each
  for (let i = 0; i < blogs.length; i++) {
    blogCards.push(
      <BlogCard
        key={i}
        title={blogs[i].title}
        description={blogs[i].description}
        image={blogs[i].image}
      />
    );
  }

  // return the section with all blog cards
  return <section className="cards-grid">{blogCards}</section>;
}
