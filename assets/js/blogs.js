const getDevBlogs = () => {
  fetch("https://dev.to/api/articles?username=rajrathod")
    .then((response) => response.json())
    .then((data) => {
        setBlogsData(data);
    })
    .catch((error) => console.log(error));
};

const setBlogsData = (data) => {
    const blogSectionElement = document.getElementById('blogSection');
    if (data.length === 0) {
        blogSectionElement.innerHTML = `
            <div class="col-12">
                <p class="blogs-empty-state">No blog posts found.</p>
            </div>
        `;
        return;
    }

    blogSectionElement.innerHTML = data.slice(0, 3).map((blog, index) => {
        const tags = blog.tag_list.slice(0, 4).map((tag) =>
            `<span class="blog-tag">#${tag}</span>`
        ).join('');

        return `
            <article class="col-12 col-md-6 col-lg-4 blog-column">
                <div class="blog-card">
                    <a class="blog-cover-link" href="${blog.url}" target="_blank" rel="noopener noreferrer" aria-label="Read ${blog.title}">
                        <img src="${blog.cover_image}" class="blog-cover" alt="${blog.title}">
                        <span class="blog-cover-action" aria-hidden="true">Read article ↗</span>
                    </a>
                    <div class="blog-card-body">
                        <div class="blog-card-meta">
                            <span class="blog-number">${String(index + 1).padStart(2, '0')}</span>
                            <span class="blog-reading-time">${blog.reading_time_minutes} min read</span>
                        </div>
                        <h4 class="blog-title">
                            <a href="${blog.url}" target="_blank" rel="noopener noreferrer">${blog.title}</a>
                        </h4>
                        <p class="blog-description">${blog.description}</p>
                        <div class="blog-card-footer">
                            <div class="blog-tags" aria-label="Article tags">${tags}</div>
                            <div class="blog-author">
                                <img src="${blog.user.profile_image}" alt="" aria-hidden="true">
                                <span>${blog.user.name}</span>
                            </div>
                            <span class="blog-publish-date">${blog.readable_publish_date}</span>
                        </div>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

getDevBlogs();
