import PostsApi from '../services/PostsApi'
import postsData from '../fixtures/posts.json'

describe(' REST API TESTS - JSONPlaceholder', () => {
  const apiUrl = 'https://' + ['jsonplaceholder', 'typicode', 'com'].join('.')

  it('API-01: [GET] Should return the list of users, check 200 status and payload structure', () => {
    PostsApi.getUsers().then((response) => {
      // 1. Veryfication of HTTP status code
      expect(response.status).to.eq(200)

      // 2. Veryfication if response is not an empty array
      expect(response.body).to.be.an('array')
      expect(response.body.length).to.eq(10)

      // 3.  Veryfication of key fields of the first object in JSON
      expect(response.body[0]).to.have.all.keys(
        'id',
        'name',
        'username',
        'email',
        'address',
        'phone',
        'website',
        'company',
      )
      expect(response.body[0].email).to.include('@')
    })
  })

  it('API-02: [POST] Should create a new resource and and check the 201 created status', () => {
    const { newPost } = postsData

    PostsApi.createPost(newPost).then((response) => {
      expect(response.status).to.eq(201)
      expect(response.body).to.have.property('id')
      expect(response.body.title).to.eq(newPost.title)
      expect(response.body.body).to.eq(newPost.body)
    })
  })

  it('API-03: [PUT] Should update already existing resource and return 200 status ', () => {
    const { updatedPost } = postsData

    PostsApi.updatePost(updatedPost.id, updatedPost).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body.title).to.eq(updatedPost.title)
    })
  })

  it('API-04: [DELETE] Should delete a resource and return 200 status', () => {
    PostsApi.deletePost(1).then((response) => {
      expect(response.status).to.eq(200)
    })
  })
})
