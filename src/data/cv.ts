import hkuLogo from '@/assets/HKU_logo.jpg'
import zjuLogo from '@/assets/zju_logo.jpg'
import tongyiLogo from '@/assets/tongyi_logo.jpeg'

export const experiences = [
	{
		company: 'Tongyi Lab, Alibaba Group',
		time: '2025.12 - current',
		title: 'Research Intern',
		location: '',
		description: '',
		logo: tongyiLogo.src
	},
	// {
	// 	company: 'Radium Institute (Institut du Radium)',
	// 	time: '1914 - 1934',
	// 	title: 'Director',
	// 	location: 'Paris, France',
	// 	description: 'Led groundbreaking studies on radioactivity and mentored future Nobel Prize laureates.',
	// },
];

export const education = [
	{
		school: 'Zhejiang University',
		time: '2022.09 - 2026.06',
		degree: 'Bachelor of Engineering',
		location: 'Hangzhou, China',
		description: '',
		logo:zjuLogo.src
	},
	{
		school: 'The University of Hong Kong',
		time: '2026.09 - 2030.09',
		degree: 'Doctor of Philosophy',
		location: 'Hong Kong SAR, China',
		description: '',
		logo:hkuLogo.src
	},
	// {
	// 	school: 'University of Paris',
	// 	time: '1891 - 1895',
	// 	degree: 'Master’s in Physics and Mathematics',
	// 	location: 'Paris, France',
	// 	description: 'Graduated at the top of her class in physics and second in mathematics.',
	// },
];

export const skills = [
	{
		title: '',
		description: '',
	},
	// {
	// 	title: 'Experimental Techniques',
	// 	description: 'Spectroscopy, Isolation of Radioactive Elements, Radiation Measurement',
	// },
];

export const publications = [
	{
		title: 'ROSE: Remove Objects with Side Effects in Videos',
		authors: 'Chenxuan Miao, Yutong Feng, Jianshu Zeng, Zixiang Gao, Hantang Liu, Yunfeng Yan, Donglian Qi, Xi Chen, Bin Wang, Hengshuang Zhao',
		venue: 'Advances in Neural Information Processing Systems 38, 149140–149162',
		conference: 'NeurIPS',
		time: '2026',

		thumbnail: '/publications/rose.png',
		links: {
			project: 'https://rose2025-inpaint.github.io/',
			paper: 'https://arxiv.org/pdf/2508.18633.pdf',
			code: 'https://github.com/Kunbyte-AI/ROSE',
		},
	},
	{
		title: 'GenieDrive: Towards Physics-Aware Driving World Model with 4D Occupancy Guided Video Generation',
		authors: 'Zhenya Yang, Zhe Liu, Yuxiang Lu, Liping Hou, Chenxuan Miao, Siyi Peng, Bailan Feng, Xiang Bai, Hengshuang Zhao',
		venue: 'Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)',
		conference: 'CVPR',
		time: '2026',

		thumbnail: '/publications/geniedrive.png',
		links: {
			project: 'https://huster-yzy.github.io/geniedrive_project_page/',
			paper: 'https://arxiv.org/pdf/2512.12751.pdf',
			code: 'https://github.com/Huster-YZY/GenieDrive',
		},
	},
	{
		title: 'Lumen: Consistent Video Relighting and Harmonious Background Replacement with Video Generative Models',
		authors: 'Jianshu Zeng, Yuxuan Liu, Yutong Feng, Chenxuan Miao, Zixiang Gao, Jiwang Qu, Jianzhang Zhang, Bin Wang, Kun Yuan',
		venue: 'arXiv preprint arXiv:2508.12945',
		conference: 'arXiv',
		time: '2025',

		thumbnail: '/publications/lumen.png',
		links: {
			project: 'https://lumen-relight.github.io/',
			paper: 'https://arxiv.org/pdf/2508.12945.pdf',
			code: 'https://github.com/Kunbyte-AI/Lumen',
		},
	},
	{
		title: 'OmniEdit-Bench: A Comprehensive Benchmark for Instruction-based Video Editing',
		authors: 'Chenxuan Miao, Yutong Feng, Yi Lu, Yunfeng Yan, Donglian Qi, Shiwei Zhang, Yu Liu, Xi Chen, Hengshuang Zhao',
		venue: 'arXiv preprint arXiv:2608.05049',
		conference: 'arXiv',
		time: '2026',

		thumbnail: '/publications/omniedit-bench.webp',
		links: {
			project: 'https://omniedit-bench.github.io/',
			paper: 'https://arxiv.org/pdf/2608.05049',
			dataset: 'https://huggingface.co/datasets/OmniEdit-Bench/OmniEdit-Bench',
		},
	},
];
