export const profile = {
	fullName: 'Chenxuan Miao',
	title: '',
	institute: 'Zhejiang University',
	author_name: 'Chenxuan Miao', // Author name to be highlighted in the papers section
	research_areas: [
		{ title: 'Video Generation', description: 'Brief description of the research interest', field: 'physics' },
	],
}

// Set equal to an empty string to hide the icon that you don't want to display
export const social = {
	email: 'weiyuchoumou526@gmail.com',
	linkedin: '',
	x: '',
	wechat: 'weiyuchoumou_mcx',
	bluesky: '',
	github: 'https://github.com/m1a0cX',
	gitlab: '',
	scholar: 'https://scholar.google.com/citations?user=184t8cAAAAAJ&hl=zh-CN',
	inspire: '',
	arxiv: '',
	orcid: '',
}

export const template = {
	website_url: 'https://localhost:4321', // Astro needs to know your site’s deployed URL to generate a sitemap. It must start with http:// or https://
	menu_left: false,
	transitions: true,
	lightTheme: 'light', // Select one of the Daisy UI Themes or create your own
	darkTheme: 'dark', // Select one of the Daisy UI Themes or create your own
	excerptLength: 200,
	postPerPage: 5,
    base: '' // Repository name starting with /
}

export const seo = {
	default_title: 'μ-Space',
	default_description: 'Astro Academia is a template for academic websites.',
	default_image: '/images/astro-academia.png',
}
