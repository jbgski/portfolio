import type { ImageMetadata } from 'astro';
import { EXTERNAL_LINKS } from '../consts';

import airplaneGoogle from '../assets/projects/airplane-google.png';
import airplaneHero from '../assets/projects/airplane-hero.png';
import airplaneMenu from '../assets/projects/airplane-menu.png';
import darkTaskManagerReal from '../assets/projects/dark-task-manager-real.jpg';
import devtoysBanner from '../assets/projects/devtoys-banner.png';
import devtoysHero from '../assets/projects/devtoys-hero.png';
import fileExplorerHero from '../assets/projects/file-explorer-hero.jpg';
import fileExplorerNested from '../assets/projects/file-explorer-nested.png';
import fileExplorerTabs from '../assets/projects/file-explorer-tabs.png';
import jithubDarkCode from '../assets/projects/jithub-dark-code.png';
import jithubDarkDashboard from '../assets/projects/jithub-dark-dashboard.png';
import jithubHero from '../assets/projects/jithub-hero.png';
import jithubLightIssue from '../assets/projects/jithub-light-issue.png';
import obsidianBanner from '../assets/projects/obsidian-banner.png';
import obsidianImporterBanner from '../assets/projects/obsidian-importer-banner.png';
import paperAnnotate from '../assets/projects/paper/paper-annotate.png';
import paperLibrary from '../assets/projects/paper/paper-library.png';
import paperOverview from '../assets/projects/paper/paper-overview.png';
import paperRoadmap from '../assets/projects/paper/paper-roadmap.png';
import pressVergeExplorer from '../assets/projects/press-verge-explorer.png';
import windowsRecovery from '../assets/projects/windows-recovery.png';

export interface ProjectMetric {
	value: string;
	label: string;
}

export interface ProjectLink {
	label: string;
	href: string;
}

export interface ProjectGalleryItem {
	image: ImageMetadata;
	caption: string;
}

export interface PortfolioProject {
	id: string;
	index: string;
	title: string;
	shortTitle: string;
	period: string;
	category: string;
	role: string;
	accent: string;
	tagline: string;
	summary: string;
	details: string[];
	stack: string[];
	metrics: ProjectMetric[];
	links: ProjectLink[];
	coverImage?: ImageMetadata;
	coverAlt: string;
	customVisual?: 'scout';
	gallery: ProjectGalleryItem[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
	{
		id: 'paper',
		index: '01',
		title: 'Paper',
		shortTitle: 'Paper',
		period: 'Sep 2024 – Now',
		category: 'Refract · Microsoft Store',
		role: 'Founder of Refract & Lead Engineer',
		accent: '#795b0f',
		tagline: 'Windows PDF, EPUB & Markdown reader by Refract with 6,700+ Store acquisitions.',
		summary:
			'Shipped under Refract (refract.fyi) on the Microsoft Store — a fast, calm reading home built with React Native for Windows and custom C# + XAML native interop.',
		details: [
			'Founded Refract to build focused, native utilities — starting with Paper, combining PDFs, EPUBs, Markdown, and Windows Ink pen/highlighter/ruler markup inside one clean local library.',
			'Engineered React Native for Windows paired with a C# and XAML native interop layer for responsive rendering, Windows Ink input, and disk-level file handling.',
			'Packaged cleanly as MSIX for Microsoft Store distribution, surpassing 6,700+ acquisitions (6.8k installs and 4,000+ documents read recently).'
		],
		stack: ['C#', 'XAML', 'React Native for Windows', 'WinRT', 'MSIX Packaging'],
		metrics: [
			{ value: '6,700+', label: 'Microsoft Store acquisitions' },
			{ value: '4,000+', label: 'Files read recently' },
			{ value: 'Refract', label: 'Founder & Lead Engineer' }
		],
		links: [
			{ label: 'Microsoft Store', href: EXTERNAL_LINKS.paperStore },
			{ label: 'Paper on Refract', href: EXTERNAL_LINKS.refractPaper },
			{ label: 'refract.fyi', href: EXTERNAL_LINKS.refractSite }
		],
		coverImage: paperOverview,
		coverAlt: 'Paper overview showcasing library, reader, Markdown, EPUB, and PDF support on Windows',
		gallery: [
			{ image: paperOverview, caption: 'Overview — PDF, EPUB, TXT, and Markdown in one calm Windows reader' },
			{ image: paperLibrary, caption: 'Unified local library organizing imported books and documents' },
			{ image: paperAnnotate, caption: 'Native Windows Ink pen, highlighter, eraser, and ruler markup' },
			{ image: paperRoadmap, caption: 'Roadmap: AI summaries, Windows Hello lock, and News' }
		]
	},
	{
		id: 'scout',
		index: '02',
		title: 'Scout',
		shortTitle: 'Scout',
		period: 'Current',
		category: 'Windows AI Agent',
		role: 'Founder & Systems Engineer',
		accent: '#0055ff',
		tagline: 'Windows AI agent built around native OS integration and deterministic computer use.',
		summary:
			'Currently building Scout directly on Windows with C#, WinUI 3, Windows App SDK, UI Automation, WinRT, and Win32.',
		details: [
			'Most desktop computer-use agents see only raw screenshot pixels. Scout pairs visual understanding with direct Windows accessibility trees and native system primitives.',
			'Engineered in C# and WinUI / Windows App SDK so the runtime inspects UI Automation element bounds, resolves Win32 window handles (`HWND`), and controls focus reliably.',
			'Designed for transparent step traces, scoped execution boundaries, and instant human takeover.'
		],
		stack: ['C#', 'WinUI 3', 'Windows App SDK', 'Win32 API', 'WinRT', 'UI Automation'],
		metrics: [
			{ value: 'WinUI 3', label: 'Native Windows host' },
			{ value: 'Win32 + UIA', label: 'OS-level inspection' },
			{ value: '2026', label: 'In active development' }
		],
		links: [],
		coverAlt: 'Scout Windows AI agent product card',
		customVisual: 'scout',
		gallery: []
	},
	{
		id: 'obsidian-importer',
		index: '03',
		title: 'Obsidian Importer (OneNote)',
		shortTitle: 'Obsidian',
		period: '2023 – 2024',
		category: '2.02M+ Downloads · TypeScript',
		role: 'Author & Maintainer (OneNote)',
		accent: '#6c31e3',
		tagline: 'Official OneNote migration pipeline in obsidianmd/obsidian-importer (2.02M+ downloads).',
		summary:
			'Built and maintained the official OneNote integration inside Obsidian’s official Importer plugin using OAuth 2.0, TypeScript, and the Microsoft Graph REST API.',
		details: [
			'Built the Microsoft OAuth authentication flow directly inside Obsidian so users can connect personal and organizational notebooks safely.',
			'Implemented full Microsoft Graph REST API traversal and HTML-to-Markdown conversion, preserving sections, nested pages, and binary attachments.',
			'Maintained across real-world scale inside obsidianmd/obsidian-importer (2,020,248+ official plugin downloads, 1,982 GitHub stars, tracked across issues #11, #105, and #177).'
		],
		stack: ['TypeScript', 'JavaScript', 'OAuth 2.0', 'Microsoft Graph REST API', 'Obsidian API'],
		metrics: [
			{ value: '2.02M+', label: 'Official plugin downloads' },
			{ value: '1,982 ★', label: 'GitHub stars (317 forks)' },
			{ value: '#11 · #105 · #177', label: 'Maintained on GitHub' }
		],
		links: [
			{ label: 'GitHub Repository', href: EXTERNAL_LINKS.obsidianRepo },
			{ label: 'Issue #11', href: EXTERNAL_LINKS.obsidianIssue11 },
			{ label: 'Issue #105', href: EXTERNAL_LINKS.obsidianIssue105 },
			{ label: 'Issue #177', href: EXTERNAL_LINKS.obsidianIssue177 }
		],
		coverImage: obsidianImporterBanner,
		coverAlt: 'Official Obsidian Importer plugin interface and branding',
		gallery: [
			{ image: obsidianImporterBanner, caption: 'Official Obsidian Importer interface in obsidianmd/obsidian-importer' },
			{ image: obsidianBanner, caption: 'Obsidian — local-first Markdown knowledge base' }
		]
	},
	{
		id: 'devtoys',
		index: '04',
		title: 'DevToys',
		shortTitle: 'DevToys',
		period: 'Sep 2021 – 2024',
		category: '32.4K+ GitHub Stars · Product UX',
		role: 'Co-Designer & Icon Author',
		accent: '#6f44ca',
		tagline: 'Initial Windows UX collaboration & shipped app icon for the 32.4K+ GitHub star utility.',
		summary:
			'Collaborated on DevToys’ initial design direction on Windows and authored its shipped application icon — now at 32,441+ GitHub stars and 4.9★ on the Store.',
		details: [
			'Joined DevToys early in September 2021 to establish a coherent Windows 11 Fluent Design direction across converters, formatters, encoders, and generators.',
			'Designed the official purple-brackets application icon shipped across GitHub and the Microsoft Store.',
			'Adopted across Windows developer workflows: 32,441+ GitHub stars, 1,810+ forks, and 3,500+ Store reviews averaging 4.9★.'
		],
		stack: ['Fluent Design', 'WinUI', 'Iconography', 'Product UX'],
		metrics: [
			{ value: '32,441+', label: 'GitHub stars (1,810 forks)' },
			{ value: '4.9 ★', label: '3,500+ Store reviews' },
			{ value: 'Shipped', label: 'Official app icon' }
		],
		links: [
			{ label: 'DevToys Designers README', href: EXTERNAL_LINKS.devtoysDesigners },
			{ label: 'GitHub Repo', href: EXTERNAL_LINKS.devtoysRepo }
		],
		coverImage: devtoysBanner,
		coverAlt: 'DevToys split light and dark Windows 11 Fluent UI showcase',
		gallery: [
			{ image: devtoysBanner, caption: 'DevToys light and dark Fluent UI running on Windows 11' },
			{ image: devtoysHero, caption: 'DevToys v2 refreshed dark-mode tools overview' }
		]
	},
	{
		id: 'jithub',
		index: '05',
		title: 'JitHub',
		shortTitle: 'JitHub',
		period: 'Mid 2021 – 2022',
		category: 'UWP / WinUI GitHub Client',
		role: 'UX/UI Designer & Branding',
		accent: '#4f46e5',
		tagline: 'Complete UX/UI, Light & Dark Mica themes, and Store artwork designed at age 13.',
		summary:
			'Designed the UX/UI, interaction flows, QA feedback, and Microsoft Store branding for JitHub — highlighted on Nerocui’s announcement blog when I was 13.',
		details: [
			'Designed multi-tab repository views, syntax-highlighted code browsing, issue/PR filter pills, and notification feeds built on Windows 11 Mica and TabView.',
			'Created both Light and Dark interface palettes alongside the purple bowler-hat Octocat identity and Microsoft Store graphics.',
			'Collaborated closely with author Nero Cui through pre-release testing and UI polish.'
		],
		stack: ['UWP', 'WinUI', 'XAML', 'Fluent Mica', 'Store Branding'],
		metrics: [
			{ value: 'Age 13', label: 'Designed from Poland' },
			{ value: 'Light + Dark', label: 'Full Mica UI system' },
			{ value: 'UWP Native', label: 'Tabbed GitHub workspace' }
		],
		links: [
			{ label: 'Nerocui Announcement Post', href: EXTERNAL_LINKS.jithubBlog }
		],
		coverImage: jithubHero,
		coverAlt: 'JitHub light and dark mode screens surrounding the JitHub logo',
		gallery: [
			{ image: jithubHero, caption: 'JitHub full showcase across light and dark Windows 11 themes' },
			{ image: jithubDarkDashboard, caption: 'Activity feed and repository sidebar with Windows 11 TabView' },
			{ image: jithubDarkCode, caption: 'Native code explorer with file tree and syntax highlighting' },
			{ image: jithubLightIssue, caption: 'Issue triage with multi-facet label, milestone, and assignee filters' }
		]
	},
	{
		id: 'file-explorer',
		index: '06',
		title: 'Windows File Explorer Concept',
		shortTitle: 'File Explorer',
		period: 'April 2021',
		category: 'The Verge · Neowin · 3K+ Upvotes',
		role: 'Concept Designer (u/Alur2020 · Age 12)',
		accent: '#c27803',
		tagline: '“The best Windows File Explorer design concept I’ve ever seen” — Tom Warren, The Verge.',
		summary:
			'Reimagined Windows File Explorer at age 12 with native tabs, nested folder trees, drive capacity bars, and color tags — earning 3,000+ upvotes and international press.',
		details: [
			'Proposed browser tabs, nested expandable folders inside the left rail, pinned cloud drives, and color tags over a year before Windows 11 added tabs.',
			'Featured on The Verge by Tom Warren, Neowin (noting 1,500+ upvotes within initial hours), HotHardware, Genbeta, and community publications worldwide.',
			'Focused on crisp Fluent Acrylic hierarchy and clear file scanning without the heavy legacy ribbon.'
		],
		stack: ['Fluent Design', 'Acrylic', 'Figma', 'Information Architecture'],
		metrics: [
			{ value: '3,000+', label: 'Reddit upvotes (r/Windows10)' },
			{ value: 'Age 12', label: 'The Verge · Neowin · HotHardware' },
			{ value: 'Genbeta', label: 'Global syndicated coverage' }
		],
		links: [
			{ label: 'The Verge', href: EXTERNAL_LINKS.vergeExplorer },
			{ label: 'Neowin', href: EXTERNAL_LINKS.neowinExplorer },
			{ label: 'HotHardware', href: EXTERNAL_LINKS.hothardwareExplorer },
			{ label: 'Genbeta', href: EXTERNAL_LINKS.genbetaExplorer }
		],
		coverImage: fileExplorerHero,
		coverAlt: 'Windows File Explorer Fluent Design concept with Home tab and Acrylic sidebar',
		gallery: [
			{ image: fileExplorerHero, caption: 'Full concept showing tabs, Home view, pinned folders, and Acrylic sidebar' },
			{ image: fileExplorerTabs, caption: 'Drive storage cards and tagged folder hierarchy' },
			{ image: fileExplorerNested, caption: 'Nested folder tree expansion inside the navigation pane' },
			{ image: pressVergeExplorer, caption: 'The Verge coverage — April 15, 2021 by Tom Warren' }
		]
	},
	{
		id: 'dark-task-manager',
		index: '07',
		title: 'Dark Task Manager Concept',
		shortTitle: 'Task Manager',
		period: 'July 2021',
		category: 'Neowin · TudoCelular · @AlurDesign',
		role: 'Concept Designer (@AlurDesign)',
		accent: '#0284c7',
		tagline: 'Real July 2021 Windows 11 dark-mode Task Manager concept featured on Neowin ahead of official builds.',
		summary:
			'Designed a Windows 11 dark-mode Task Manager concept posted as @AlurDesign in July 2021 — covered by Neowin and TudoCelular months before Microsoft added dark mode.',
		details: [
			'Created during the first Windows 11 preview wave when Microsoft’s native Task Manager remained bright white across dark desktop themes.',
			'Paired rounded Fluent surfaces, Segoe UI Variable typography, clean horizontal Performance/Processes/Startup/Users/Services navigation, and high-contrast device sparklines (CPU, Memory, SSD, Wi-Fi, RTX GPU).',
			'Featured on Neowin ("New Windows 11 concept shows what Task Manager with dark mode could look like") and TudoCelular ahead of official insider support in Build 22538.'
		],
		stack: ['Windows 11 Fluent', 'Segoe UI Variable', 'Dark UI Systems', 'Figma'],
		metrics: [
			{ value: 'Jul 22, 2021', label: 'Predated Win11 Build 22538' },
			{ value: 'Neowin', label: 'Featured article & discussion' },
			{ value: 'TudoCelular', label: 'International press' }
		],
		links: [
			{ label: 'Neowin Article', href: EXTERNAL_LINKS.neowinTaskMgr },
			{ label: 'Reddit Post (r/Windows10)', href: EXTERNAL_LINKS.redditTaskMgr }
		],
		coverImage: darkTaskManagerReal,
		coverAlt: 'Original Windows 11 Dark Mode Task Manager concept by Jakub (@AlurDesign)',
		gallery: [
			{ image: darkTaskManagerReal, caption: 'Original July 22, 2021 concept screenshot as featured on Neowin' }
		]
	},
	{
		id: 'airplane-labs',
		index: '08',
		title: 'Airplane & Native Labs',
		shortTitle: 'Airplane',
		period: '2021 – 2026',
		category: 'WebView2 · WinRT · Swift',
		role: 'Designer & Native Developer',
		accent: '#372bad',
		tagline: 'Airplane WebView2 browser, C++/WinRT Game Bar widgets, Windows Recovery, Swift Student Challenge & Godot.',
		summary:
			'Spanning from an early Fluent WebView2 browser and system concepts to freelance C++/WinRT Direct2D widgets, SwiftUI, and a 2026 internship in Portugal.',
		details: [
			'Airplane Browser (2021–2022): Minimal Fluent UWP browser built on WebView2 with clean top tab chrome, reading mode, quick notes, and focus mode.',
			'Freelance & System Concepts: Built C++/WinRT DirectX + Direct2D Xbox Game Bar widgets, Swish Desktop Widget Store refresh, Windows Recovery dark concept, and Windows 11 x Material You.',
			'2025–2026 Highlights: Built Food Radar for Swift Student Challenge 2026, led a small Godot dev team during a spring 2026 internship in Portugal, and surfaced Microsoft 365’s 3D icon exploration as @jbgski across Windows Central, Windows Latest & Creative Bloq.'
		],
		stack: ['WebView2', 'C++/WinRT', 'DirectX + Direct2D', 'SwiftUI', 'Godot'],
		metrics: [
			{ value: 'WebView2', label: 'Airplane Fluent browser' },
			{ value: 'C++/WinRT', label: 'Direct2D Game Bar widgets' },
			{ value: 'Swift + Godot', label: '2026 challenge & internship' }
		],
		links: [
			{ label: 'Windows Central (3D Icons)', href: EXTERNAL_LINKS.windowsCentralOffice },
			{ label: 'Creative Bloq Feature', href: EXTERNAL_LINKS.creativeBloqOffice }
		],
		coverImage: airplaneHero,
		coverAlt: 'Airplane WebView2 browser running on Windows 11 with clean start page',
		gallery: [
			{ image: airplaneHero, caption: 'Airplane browser — Fluent UWP WebView2 start surface on Windows 11' },
			{ image: airplaneGoogle, caption: 'Airplane rendering live web content with minimal glass chrome' },
			{ image: airplaneMenu, caption: 'Quick tools menu: Reading Mode, Note, Incognito, and Focus' },
			{ image: windowsRecovery, caption: 'Windows Recovery Environment dark concept (July 2021)' }
		]
	}
];
