const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21,
        isLiked: false
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4,
        isLiked: false
    },
    {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152,
        isLiked: false
    }
];

function formatLikes(count) {
    if (count >= 1000) {
        return (count / 1000).toFixed(1) + 'k';
    }
    return count.toLocaleString();
}

function renderPosts() {
    const postsContainer = document.getElementById('posts-container');
    postsContainer.innerHTML = '';
    
    posts.forEach((post, index) => {
        const postElement = document.createElement('article');
        postElement.classList.add('post-card');
        postElement.dataset.index = index;
        
        const likeClass = post.isLiked ? 'Like icon-img liked' : 'Like icon-img';
        
        postElement.innerHTML = `
            <div class="profile-header">
                <img src="${post.avatar}" alt="${post.name} avatar" class="profile-avatar">
                <div class="profile-info">
                    <h3 class="profile-name">${post.name}</h3>
                    <p class="profile-location">${post.location}</p>
                </div>
            </div>
            <div class="post-image-container" style="position: relative;">
                <img src="${post.post}" alt="${post.name} post" class="post-image">
                <div class="heart-animation">❤</div>
            </div>
            <div class="post-actions" aria-label="Post actions" role="group">
                <img src="images/icon-heart.png" alt="Like" class="${likeClass}" data-index="${index}">
                <img src="images/icon-comment.png" alt="Comment" class="Comment icon-img">
                <img src="images/icon-dm.png" alt="Send Direct Message" class="Send icon-img">
            </div>
            <p class="likes-count">${formatLikes(post.likes)} likes</p>
            <p class="post-caption"><span class="caption-text">${post.username}</span> ${post.comment}</p>
        `;
        
        postsContainer.appendChild(postElement);
    });
    
    addEventListeners();
}

function addEventListeners() {
    document.querySelectorAll('.Like.icon-img').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            toggleLike(index, this);
        });
    });
    
    document.querySelectorAll('.post-image').forEach(img => {
        img.addEventListener('dblclick', function() {
            const postCard = this.closest('.post-card');
            const index = parseInt(postCard.dataset.index);
            const likeBtn = postCard.querySelector('.Like.icon-img');
            
            const heart = this.parentNode.querySelector('.heart-animation');
            heart.classList.add('animate-heart');
            
            setTimeout(() => {
                heart.classList.remove('animate-heart');
            }, 1000);
            
            if (!posts[index].isLiked) {
                toggleLike(index, likeBtn);
            }
        });
    });
}

function toggleLike(index, btnElement) {
    posts[index].isLiked = !posts[index].isLiked;
    
    if (posts[index].isLiked) {
        posts[index].likes++;
        btnElement.classList.add('liked');
    } else {
        posts[index].likes--;
        btnElement.classList.remove('liked');
    }
    
    const postCard = btnElement.closest('.post-card');
    const likesCountElement = postCard.querySelector('.likes-count');
    likesCountElement.textContent = `${formatLikes(posts[index].likes)} likes`;
}

document.addEventListener('DOMContentLoaded', function() {
    renderPosts();
});
