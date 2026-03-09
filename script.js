const blogs = [
{
category:"Technology",
title:"Future of Artificial Intelligence",
desc:"Explore how AI is transforming industries and shaping the future.",
img:"/Blog Website Project/Future of Artificial Intelligence.jpg"
},
{
category:"Travel",
title:"Top 10 Travel Destinations",
desc:"Discover the most beautiful places to travel in 2026.",
img:"/Blog Website Project/Top 10 Travel Destinations.jpg"
},
{
category:"Programming",
title:"Learning JavaScript in 2026",
desc:"A beginner guide to mastering JavaScript quickly.",
img:"/Blog Website Project/Learning JavaScript in 2026.jpg"
},
{
category:"Food",
title:"Healthy Food for Developers",
desc:"Improve productivity with the right food habits.",
img:"/Blog Website Project/Heathly food for developers.jpg"
},
{
category:"Startup",
title:"How to Start a Startup",
desc:"Step-by-step guide for launching your own company.",
img:"/Blog Website Project/How to Start a Startup.jpg"
},
{
category:"Technology",
title:"The Rise of Quantum Computing",
desc:"Understanding the next revolution in computing.",
img:"/Blog Website Project/The Rise of Quantum Computing.jpg"
},
{
category:"Design",
title:"UI/UX Trends in 2026",
desc:"Modern design trends that are shaping websites today.",
img:"/Blog Website Project/Ui Ux.jpg"
},
{
category:"Business",
title:"Digital Marketing Strategies",
desc:"Boost your brand with powerful marketing techniques.",
img:"/Blog Website Project/Digital Marketing Strategies.jpg"
},
{
category:"Lifestyle",
title:"Work From Home Productivity",
desc:"Tips to stay productive while working remotely.",
img:"/Blog Website Project/Work From Home Productivity.jpg"
},
{
category:"Programming",
title:"Best Coding Practices",
desc:"Write clean and maintainable code like a professional.",
img:"/Blog Website Project/Best Coding Practices.jpg"
}
];

const container = document.getElementById("blogContainer");

function displayBlogs(blogList){
container.innerHTML="";

blogList.forEach(blog => {
container.innerHTML += `
<div class="blog-card">
<img src="${blog.img}">
<div class="blog-content">
<p class="category">${blog.category}</p>
<h3 class="blog-title">${blog.title}</h3>
<p class="blog-desc">${blog.desc}</p>
<span class="read-more">Read More</span>
</div>
</div>
`;
});
}

displayBlogs(blogs);


document.getElementById("searchInput").addEventListener("keyup", function(){
const value = this.value.toLowerCase();

const filtered = blogs.filter(blog =>
blog.title.toLowerCase().includes(value) ||
blog.category.toLowerCase().includes(value)
);

displayBlogs(filtered);
});