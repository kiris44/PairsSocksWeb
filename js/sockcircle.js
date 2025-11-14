// SockCircle Community Interactions
document.addEventListener('DOMContentLoaded', function() {
    // Initialize if on SockCircle page
    if (document.getElementById('sockcircle')) {
        initSockCircle();
    }
});

function initSockCircle() {
    // Like functionality
    document.addEventListener('click', function(e) {
        // Handle like button clicks
        if (e.target.closest('.post-stats span:first-child')) {
            const likeBtn = e.target.closest('span');
            const icon = likeBtn.querySelector('i');
            const count = parseInt(likeBtn.textContent.trim().split(' ')[1]) || 0;
            
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas', 'text-danger');
                likeBtn.innerHTML = `<i class="fas fa-heart text-danger"></i> ${count + 1}`;
            } else {
                icon.classList.remove('fas', 'text-danger');
                icon.classList.add('far');
                likeBtn.innerHTML = `<i class="far fa-heart"></i> ${Math.max(0, count - 1)}`;
            }
        }
        
        // Handle comment button clicks
        else if (e.target.closest('.post-stats span:last-child')) {
            const commentBtn = e.target.closest('span');
            const post = commentBtn.closest('.post');
            const commentsSection = post.querySelector('.post-comments');
            commentsSection.style.display = commentsSection.style.display === 'none' ? 'block' : 'none';
        }
        
        // Handle comment submission
        else if (e.target.closest('.comment-reply button') || (e.target.closest('.comment-reply') && e.key === 'Enter')) {
            const button = e.target.closest('button') || 
                          (e.key === 'Enter' ? e.target.closest('.comment-reply').querySelector('button') : null);
            
            if (button) {
                const commentReply = button.closest('.comment-reply');
                const input = commentReply.querySelector('input');
                const commentText = input.value.trim();
                
                if (commentText) {
                    const commentsContainer = commentReply.parentNode;
                    const newComment = document.createElement('div');
                    newComment.className = 'comment';
                    newComment.innerHTML = `
                        <img src="https://ui-avatars.com/api/?name=You" alt="You" class="comment-pic">
                        <div class="comment-content">
                            <strong>You</strong> ${commentText}
                        </div>
                    `;
                    
                    commentsContainer.insertBefore(newComment, commentReply);
                    input.value = '';
                    
                    // Update comment count
                    const post = commentsContainer.closest('.post');
                    if (post) {
                        const commentCountEl = post.querySelector('.post-stats span:last-child');
                        if (commentCountEl) {
                            const commentCount = parseInt(commentCountEl.textContent.trim().split(' ')[1]) || 0;
                            commentCountEl.innerHTML = `<i class="far fa-comment"></i> ${commentCount + 1}`;
                        }
                    }
                }
            }
        }
    });
    
    // Handle Enter key in comment input
    document.addEventListener('keypress', function(e) {
        if (e.target.matches('.comment-reply input') && e.key === 'Enter') {
            const button = e.target.nextElementSibling;
            if (button) button.click();
        }
    });
    
    // Post submission
    const postBtn = document.querySelector('.post-btn');
    if (postBtn) {
        postBtn.addEventListener('click', createNewPost);
        
        // Also handle Enter key in post input
        const postInput = document.querySelector('.post-input');
        if (postInput) {
            postInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    createNewPost();
                }
            });
        }
    }
    
    // Initialize all comment sections as hidden
    document.querySelectorAll('.post-comments').forEach(commentsSection => {
        commentsSection.style.display = 'none';
    });
}

function createNewPost() {
    const postInput = document.querySelector('.post-input');
    const postContent = postInput ? postInput.value.trim() : '';
    
    if (postContent) {
        const postsFeed = document.querySelector('.posts-feed');
        if (!postsFeed) return;
        
        const newPost = document.createElement('div');
        newPost.className = 'post';
        newPost.innerHTML = `
            <div class="post-header">
                <img src="https://ui-avatars.com/api/?name=You" alt="You" class="profile-pic">
                <div class="user-info">
                    <h4>You</h4>
                    <span class="post-time">Just now</span>
                </div>
            </div>
            <div class="post-content">
                <p>${postContent}</p>
            </div>
            <div class="post-stats">
                <span><i class="far fa-heart"></i> 0</span>
                <span><i class="far fa-comment"></i> 0</span>
            </div>
            <div class="post-comments">
                <div class="comment-reply">
                    <input type="text" placeholder="Write a comment...">
                    <button><i class="fas fa-paper-plane"></i></button>
                </div>
            </div>
        `;
        
        postsFeed.insertBefore(newPost, postsFeed.firstChild);
        postInput.value = '';
        
        // Initialize the new post's comment section as hidden
        const commentsSection = newPost.querySelector('.post-comments');
        if (commentsSection) {
            commentsSection.style.display = 'none';
        }
    }
}
