// Global portfolio constants

export const SITE_AUTHOR = 'Jakub';
export const SITE_TITLE = 'Jakub — Founder of Refract, Poland';
export const SITE_DESCRIPTION =
	'18-year-old product builder from Poland and founder of Refract (refract.fyi). Native Windows apps, AI agents, and interfaces featured in The Verge, Neowin, Windows Central, and Creative Bloq.';
export const SITE_HANDLE = '@jbgsky';
export const SITE_DOMAIN = 'jbg.ski';
export const CONTACT_EMAIL = 'hey@jbg.ski';
export const POLAND_TIMEZONE = 'Europe/Warsaw';
// Optional LinkedIn profile URL (rendered in footer & JSON-LD when set)
export const LINKEDIN_URL = '';

// Optional GA4 measurement ID (set PUBLIC_GOOGLE_ANALYTICS_ID / GOOGLE_ANALYTICS_ID or paste ID here)
export const GOOGLE_ANALYTICS_ID =
	import.meta.env.PUBLIC_GOOGLE_ANALYTICS_ID ??
	import.meta.env.GOOGLE_ANALYTICS_ID ??
	'';

export const EXTERNAL_LINKS = {
	vergeExplorer:
		'https://www.theverge.com/2021/4/15/22385247/windows-file-explorer-design-concept-tabs-nested-folders',
	neowinExplorer:
		'https://www.neowin.net/news/mouth-watering-user-concept-of-windows-10-file-explorer-has-reddit-salivating/',
	neowinTaskMgr:
		'https://www.neowin.net/news/new-windows-11-concept-shows-what-task-manger-with-dark-mode-could-look-like/',
	windowsCentralOffice:
		'https://www.windowscentral.com/software-apps/microsoft-offers-a-gift-card-to-a-select-few-for-feedback-on-new-office-icons',
	windowsLatestOffice:
		'https://www.windowslatest.com/2025/04/09/microsoft-365-teases-new-3d-office-icons-for-windows-11-revamp-to-reflect-ai/',
	creativeBloqOffice:
		'https://www.creativebloq.com/design/logos-icons/the-proposed-new-microsoft-office-icons-are-creating-a-huge-design-debate',
	genbetaExplorer:
		'https://www.genbeta.com/windows/este-diseno-conceptual-explorador-windows-10-uno-mejores-que-veras-existe-forma-usar-algo-parecido',
	spidersWebOffice:
		'https://spidersweb.pl/2025/04/microsoft-365-office-nowe-ikony.html',
	hothardwareExplorer:
		'https://hothardware.com/news/should-microsoft-adopt-this-slick-windows-10-file-explorer-fluent-design-ui-concept',
	redditTaskMgr:
		'https://www.reddit.com/r/Windows10/comments/opaz76/dark_mode_task_manager_concept/',
	devtoysDesigners: 'https://github.com/DevToys-app/DevToys#designers',
	devtoysRepo: 'https://github.com/DevToys-app/DevToys',
	obsidianIssue11: 'https://github.com/obsidianmd/obsidian-importer/issues/11',
	obsidianIssue105: 'https://github.com/obsidianmd/obsidian-importer/issues/105',
	obsidianIssue177: 'https://github.com/obsidianmd/obsidian-importer/issues/177',
	obsidianRepo: 'https://github.com/obsidianmd/obsidian-importer',
	jithubBlog:
		'https://nerocui.com/2021/09/01/announcing-jithub-a-uwp-github-client/#:~:text=Jakub%20is%20a%2013%2Dyear%2Dold%20UI/UX%20designer%20from%20Poland',
	paperStore: 'https://apps.microsoft.com/detail/9pjkn3wdpm1b',
	refractPaper: 'https://refract.fyi/paper',
	refractSite: 'https://refract.fyi',
	refractGithub: 'https://github.com/TheRefractCo',
	personalGithub: 'https://github.com/p3rid0t',
	socialX: 'https://x.com/jbgsky',
} as const;
