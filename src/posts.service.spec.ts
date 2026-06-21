import { Post, PostsService } from './posts.service';

describe('PostsService', () => {
  let postsService: PostsService;
  const post: Omit<Post, 'id' | 'date'> = {
    text: 'Mocked post',
  };

  beforeEach(async () => {
    postsService = new PostsService();

    postsService.create({ text: 'Some pre-existing post' });
  });

  it('should add a new post', () => {
    const newPost = { text: 'Mocked post' };
    
    const createdPost = postsService.create(newPost);
    
    expect(createdPost).toBeDefined();
    expect(createdPost.id).toBeDefined();
    expect(typeof createdPost.id).toBe('string');
    expect(createdPost.id.length).toBeGreaterThan(0);
    expect(createdPost.text).toBe(newPost.text);
    expect(createdPost.date).toBeDefined();
     expect(new Date(createdPost.date).toString()).not.toBe('Invalid Date');
    expect(postsService.find(createdPost.id)).toEqual(createdPost);
  });

  it('should find a post', () => {
    const newPost = { text: 'Post to find' };
    const createdPost = postsService.create(newPost);
    
    const foundPost = postsService.find(createdPost.id);
    
    expect(foundPost).toBeDefined();
    expect(foundPost?.id).toBe(createdPost.id);
    expect(foundPost?.text).toBe(newPost.text);
    expect(foundPost?.date).toBe(createdPost.date);
  });
});