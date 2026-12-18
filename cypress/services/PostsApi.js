class PostsAPI {
  baseUrl = 'https://' + ['jsonplaceholder', 'typicode', 'com'].join('.')

  getUsers() {
    return cy.request('GET', `${this.baseUrl}/users`)
  }

  createPost(postData) {
    return cy.request('POST', `${this.baseUrl}/posts`, postData)
  }

  updatePost(postId, postData) {
    return cy.request('PUT', `${this.baseUrl}/posts/${postId}`, postData)
  }

  deletePost(postId) {
    return cy.request('DELETE', `${this.baseUrl}/posts/${postId}`)
  }
}

export default new PostsAPI()
