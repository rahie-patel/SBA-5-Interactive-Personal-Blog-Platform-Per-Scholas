//Retrieve DOM elements
const blogForm = document.getElementById('blog-form');
const blogTitle = document.getElementById('blog-title');
const blogContent = document.getElementById('blog-content-text');   
const titleError = document.getElementById('title-error');
const contentError = document.getElementById('content-error');
const postsContainer = document.getElementById('posts-container');

//create array for blog posts using local storage
let posts = JSON.parse(localStorage.getItem('blog-posts')) || [];

//Add event listener for submit button 
blogForm.addEventListener('submit', function(event) {
    event.preventDefault();
    // Handle form submission logic here
    const title = blogTitle.value;
    const content = blogContent.value;

    console.log(title);
    console.log(content);
    
    // Validate form inputs for if title is blank or content is blank
    if(title.trim() === ""){
        titleError.textContent = "Title is required";
    } else {
        titleError.textContent = "";
    }

    if(content.trim() === ""){
        contentError.textContent = "Content is required";
    } else {
        contentError.textContent = "";
    }
    if(title.trim() !== "" && content.trim() !== "") {
        titleError.textContent = "";
        contentError.textContent = "";
    }

    //create object for posts to store
    const post = {
        title: title,
        content: content
    }

    //push post object into posts array that is in localstorage
    posts.push(post);
    //JSON stringify to save information as text in array using local storage
    localStorage.setItem('blog-posts', JSON.stringify(posts));
    //make sure post was created properly
    console.log(post);

    

    //reset/clear blog title and blog content input forms when submitting a blog
    blogForm.reset();

    //function to display posts on website 
    function displayPost(post){
        //create HTML elements for post div container from Javascript
        const postElement = document.createElement('div');
        const postTitle = document.createElement('h3');
        const postContent = document.createElement('p');

        //add title and content to the HTML elements from post object 
        postTitle.textContent = post.title;
        postContent.textContent = post.content;

        //append the HTML elements to the post div container
        postElement.appendChild(postTitle);
        postElement.appendChild(postContent);

        //append the post div container to the posts container
        postsContainer.appendChild(postElement);
    }

    displayPost(post);
});


