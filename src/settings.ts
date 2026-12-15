export const profile = {
	fullName: 'Chenxuan Miao',
	chineseName: '缪晨轩',
	title: '',
	institute: 'The University of Hong Kong (HKU)',
	author_name: 'Chenxuan Miao', // Author name to be highlighted in the papers section
	research_areas: [
		{
			title: 'Video Generation',
			description: 'How can we control camera and subject motion in long videos while preserving character identity and scene geometry across shots?',
			field: 'computer-science',
		},
		{
			title: 'Video Editing',
			description: 'How can we edit a video’s appearance, lighting, or motion over multiple rounds while preserving earlier edits and unrelated details?',
			field: 'computer-science',
		},
		{
			title: 'World Models',
			description: 'How can models learn 3D structure and physical dynamics from video to predict how a scene will evolve under different actions?',
			field: 'computer-science',
		},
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
	website_url: 'https://m1a0cx.github.io', // Astro needs to know your site’s deployed URL to generate a sitemap. It must start with http:// or https://
	menu_left: false,
	transitions: true,
	lightTheme: 'light', // Select one of the Daisy UI Themes or create your own
	darkTheme: 'dark', // Select one of the Daisy UI Themes or create your own
	excerptLength: 200,
	postPerPage: 5,
	base: '',
}

export const seo = {
	default_title: 'μ-Space',
	default_description: 'Chenxuan Miao, PhD student at The University of Hong Kong working on video generation and editing.',
	default_image: `${template.base}/publications/rose.png`,
}
