class Comment {
    public id: number;
    public userId: number;
    public content: string;
    public replies: Comment[];

    constructor(id: number, userId: number, content: string) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.replies = [];
    }
    public addReply(reply: Comment): void {
        this.replies.push(reply);
    }
}

class Post {
    public id: number;
    public userId: number;
    public content: string;
    public likes: number[];
    public comments: Comment[];

    constructor(id: number, userId: number, content: string) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.likes = [];
        this.comments = [];
    }
    public addLike(userId: number): void {
        if (!this.likes.includes(userId)) {
        this.likes.push(userId);
        }
    }
    public addComment(comment: Comment): void {
        this.comments.push(comment);
    }
}

class User {
    public id: number;
    public posts: Post[];
    public followers: User[];

    constructor(id: number) {
        this.id = id;
        this.posts = [];
        this.followers = [];
    }
    public createPost(content: string): Post {
        const post = new Post(PostIdGenerator.next(), this.id, content);
        this.posts.push(post);
        return post;
    }
    public comment(post: Post, commentContent: string): void {
        const comment = new Comment(CommentIdGenerator.next(), this.id, commentContent);
        post.addComment(comment);
    }
    public follow(user: User): void {
        if (!this.followers.includes(user)) {
        this.followers.push(user);
        }
    }
    public likePost(post: Post): void {
        post.addLike(this.id);
    }
    public viewFeed(): void {
        console.log(`== Feed của người dùng ${this.id} ==`);
        for (const user of this.followers) {
        for (const post of user.posts) {
            console.log(`Bài đăng #${post.id} của người dùng ${user.id}: ${post.content}`);
            console.log(`${post.likes.length} thích, ${post.comments.length} bình luận`);
        }
        }
    }
}

class PostIdGenerator {
    private static currentId = 1;
    public static next(): number {
        return this.currentId++;
    }
}
class CommentIdGenerator {
    private static currentId = 1;
    public static next(): number {
        return this.currentId++;
    }
}

// Tạo người dùng
const userA = new User(1);
const userB = new User(2);

userA.follow(userB);

const post1 = userB.createPost("Xin chào mọi người!");
const post2 = userB.createPost("Hôm nay trời đẹp quá!");

userA.likePost(post1);
userA.comment(post1, "Rất hay!");

userA.viewFeed();