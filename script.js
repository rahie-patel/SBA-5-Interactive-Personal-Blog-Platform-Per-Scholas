const blogForm = document.getElementById('blog-form');
const blogTitle = document.getElementById('blog-title');
const blogContent = document.getElementById('blog-content-text');   

blogForm.addEventListener('submit', function(event) {
    event.preventDefault();
    // Handle form submission logic here
    const title = blogTitle.value;
    const content = blogContent.value;

    console.log(title);
    console.log(content);
});


