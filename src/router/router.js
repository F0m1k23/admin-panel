import { createRouter, createWebHistory } from 'vue-router'
const router = createRouter({
	history: createWebHistory(),
	routes: [
		{
			path: '/',
			component: () => import('../pages/index.vue'),
			name: 'index',
			redirect: '/admin/posts',
		},
		{
			path: '/admin/posts',
			component: () => import('../pages/admin/posts/index.vue'),
			name: 'admin.posts.index',
		},
		{
			path: '/admin/posts/create',
			component: () => import('../pages/admin/posts/create.vue'),
			name: 'admin.posts.create',
		},
		{
			path: '/admin/posts/:id/edit',
			component: () => import('../pages/admin/posts/edit.vue'),
			name: 'admin.posts.edit',
		},
		{
			path: '/admin/posts/:id',
			component: () => import('../pages/admin/posts/show.vue'),
			name: 'admin.posts.show',
		},
		{
			path: '/admin/dashboard',
			component: () => import('../pages/admin/dashboard/index.vue'),
			name: 'admin.dashboard.index',
		},
	],
})
export default router
