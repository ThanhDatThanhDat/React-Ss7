var Comment = /** @class */ (function () {
    function Comment(id, userId, content) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.replies = [];
    }
    Comment.prototype.addReply = function (reply) {
        this.replies.push(reply);
    };
    return Comment;
}());
var Post = /** @class */ (function () {
    function Post(id, userId, content) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.likes = [];
        this.comments = [];
    }
    Post.prototype.addLike = function (userId) {
        if (!this.likes.includes(userId)) {
            this.likes.push(userId);
        }
    };
    Post.prototype.addComment = function (comment) {
        this.comments.push(comment);
    };
    return Post;
}());
var User = /** @class */ (function () {
    function User(id) {
        this.id = id;
        this.posts = [];
        this.followers = [];
    }
    User.prototype.createPost = function (content) {
        var post = new Post(PostIdGenerator.next(), this.id, content);
        this.posts.push(post);
        return post;
    };
    User.prototype.comment = function (post, commentContent) {
        var comment = new Comment(CommentIdGenerator.next(), this.id, commentContent);
        post.addComment(comment);
    };
    User.prototype.follow = function (user) {
        if (!this.followers.includes(user)) {
            this.followers.push(user);
        }
    };
    User.prototype.likePost = function (post) {
        post.addLike(this.id);
    };
    User.prototype.viewFeed = function () {
        console.log("== Feed c\u1EE7a ng\u01B0\u1EDDi d\u00F9ng ".concat(this.id, " =="));
        for (var _i = 0, _a = this.followers; _i < _a.length; _i++) {
            var user = _a[_i];
            for (var _b = 0, _c = user.posts; _b < _c.length; _b++) {
                var post = _c[_b];
                console.log("B\u00E0i \u0111\u0103ng #".concat(post.id, " c\u1EE7a ng\u01B0\u1EDDi d\u00F9ng ").concat(user.id, ": ").concat(post.content));
                console.log("".concat(post.likes.length, " th\u00EDch, ").concat(post.comments.length, " b\u00ECnh lu\u1EADn"));
            }
        }
    };
    return User;
}());
var PostIdGenerator = /** @class */ (function () {
    function PostIdGenerator() {
    }
    PostIdGenerator.next = function () {
        return this.currentId++;
    };
    PostIdGenerator.currentId = 1;
    return PostIdGenerator;
}());
var CommentIdGenerator = /** @class */ (function () {
    function CommentIdGenerator() {
    }
    CommentIdGenerator.next = function () {
        return this.currentId++;
    };
    CommentIdGenerator.currentId = 1;
    return CommentIdGenerator;
}());
// Tạo người dùng
var userA = new User(1);
var userB = new User(2);
userA.follow(userB);
var post1 = userB.createPost("Xin chào mọi người!");
var post2 = userB.createPost("Hôm nay trời đẹp quá!");
userA.likePost(post1);
userA.comment(post1, "Rất hay!");
userA.viewFeed();
