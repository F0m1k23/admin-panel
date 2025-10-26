import { defineStore } from 'pinia'
import axios from 'axios'
import { ref, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export const usePostsStore = defineStore('posts', () => {
	const posts = ref([])
	const post = reactive({})
	const router = useRouter() // выносим router в область видимости хранилища

	const getPost = () => {
		const route = useRoute() // получаем route внутри функции
		axios.get(`http://localhost:3000/posts/${route.params.id}`).then(res => {
			Object.assign(post, res.data) // используем post напрямую, а не this.post
		})
	}

	const getPosts = () => {
		axios.get('http://localhost:3000/posts').then(res => {
			posts.value = res.data // используем posts.value, а не this.posts
		})
	}

	const deletePost = postToDelete => {
		axios.delete(`http://localhost:3000/posts/${postToDelete.id}`).then(res => {
			posts.value = posts.value.filter(item => item != postToDelete)
		})
		console.log(postToDelete)
	}

	const updatePost = () => {
		axios
			.patch(`http://localhost:3000/posts/${post.id}`, post) // используем post напрямую
			.then(res => {
				alert('Пост обновлен')
				router.push({ name: 'admin.posts.index' }) // используем router
			})
	}

	return {
		posts,
		post,
		getPost,
		getPosts,
		deletePost,
		updatePost,
	}
})
