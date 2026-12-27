import type { ImageMetadata } from 'astro';
import { EXTERNAL_LINKS } from '../consts';

import airplaneGoogle from '../assets/projects/airplane-google.png';
import airplaneHero from '../assets/projects/airplane-hero.png';
import airplaneMenu from '../assets/projects/airplane-menu.png';
import devtoysBanner from '../assets/projects/devtoys-banner.png';
import devtoysHero from '../assets/projects/devtoys-hero.png';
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
	customVisual?: 'scout' | 'taskmgr';
	gallery: ProjectGalleryItem[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
	{
		id: 'paper',
		index: '01',
		title: 'Paper',
		shortTitle: 'Paper',
		period: 'Sep 2024 – Now',
		category: 'Microsoft Store · Product',
		role: 'Creator & Lead Engineer',
		accent: '#795b0f',
		tagline: 'All-in-one Windows PDF & e-book reader with 6,700+ Store acquisitions.',
		summary:
			'Shipped Paper on the Microsoft Store — a fast, native Windows reading home for PDFs, EPUBs, Markdown, and Windows Ink annotations built with C#, XAML, and React Native for Windows.',
		details: [
			'Paper brings PDFs, e-books, notes, and natural Windows Ink pen/highlighter/ruler markup together inside a calm, native reading workspace.',
			'Engineered with React Native for Windows paired with a custom C# and XAML interop layer for low-latency native rendering, file handling, and Windows Ink support.',
			'Instrumented with PostHog analytics and Sentry error collection, packaged as a clean MSIX release for Microsoft Store distribution — reaching 6,700+ acquisitions (6.8k installs and 4k files read recently).'
		],
		stack: ['C#', 'XAML', 'React Native for Windows', 'WinRT', 'MSIX Packaging'],
		metrics: [
			{ value: '6,700+', label: 'Microsoft Store acquisitions' },
			{ value: '4k', label: 'Files read recently' },
			{ value: 'C# + RNW', label: 'Native Windows interop' }
		],
		links: [
			{ label: 'Paper on Refract', href: EXTERNAL_LINKS.refractPaper },
			{ label: 'The Refract Co.', href: EXTERNAL_LINKS.refractSite }
		],
		coverImage: paperOverview,
		coverAlt: 'Paper overview showcasing library, reader, Markdown, EPUB, and PDF support on Windows',
		gallery: [
			{ image: paperOverview, caption: 'Paper overview — PDF, EPUB, TXT, and MD formats in one calm reader' },
			{ image: paperLibrary, caption: 'Unified library grid organizing imported books and documents' },
			{ image: paperAnnotate, caption: 'Native Windows Ink pen, highlighter, eraser, and ruler annotations' },
			{ image: paperRoadmap, caption: 'Upcoming capabilities: AI summaries, Windows Hello lock, and News' }
		]
	},
	{
		id: 'scout',
		index: '02',
		title: 'Scout',
		shortTitle: 'Scout',
		period: 'Building Now · 2026',
		category: 'Windows AI Agent',
		role: 'Founder & Systems Engineer',
		accent: '#005fb8',
		tagline: 'Windows AI agent built around native OS integration and computer use.',
		summary:
			'Currently building Scout — a computer-use AI agent designed from the ground up for Windows using WinUI, C#, UI Automation, WinRT, and Win32.',
		details: [
			'Most desktop computer-use agents rely strictly on slow screenshot-and-coordinate guessing. Scout pairs visual understanding with deep Windows OS primitives.',
			'Built directly in C# and WinUI / Windows App SDK so the agent can inspect accessibility trees, invoke native Win32/WinRT APIs, manage window focus deterministically, and stay responsive.',
			'Designed around transparent action traces, sandboxed execution boundaries, and keyboard-first human handoff.'
		],
		stack: ['C#', 'WinUI 3', 'Windows App SDK', 'Win32 API', 'WinRT', 'UI Automation'],
		metrics: [
			{ value: 'WinUI / C#', label: 'Native host & execution' },
			{ value: 'Win32 + UIA', label: 'OS-level inspection' },
			{ value: 'Active', label: 'In development' }
		],
		links: [],
		coverAlt: 'Scout Windows AI agent console showing native Win32 and UI Automation computer-use traces',
		customVisual: 'scout',
		gallery: []
	},
	{
		id: 'obsidian-importer',
		index: '03',
		title: 'Obsidian Importer (OneNote)',
		shortTitle: 'Obsidian',
		period: '2023 – 2024',
		category: 'Open Source · TypeScript',
		role: 'Author & Maintainer (OneNote)',
		accent: '#6c31e3',
		tagline: 'Official Obsidian Importer integration for Microsoft OneNote via OAuth & Graph API.',
		summary:
			'Built and maintained the official OneNote migration pipeline inside obsidianmd/obsidian-importer using OAuth, TypeScript, and the Microsoft Graph REST API.',
		details: [
			'Implemented the Microsoft account OAuth flow inside Obsidian so users can securely authorize read access to cloud-synced OneNote notebooks across personal and work accounts.',
			'Built the Microsoft Graph REST API traversal and HTML-to-Markdown conversion layer, preserving notebook/section hierarchy, nested pages, and binary attachments.',
			'Maintained real-world edge cases across large vaults, Graph API throttling/rate limits, and conflicting attachment names across public GitHub issues (#11, #105, #177).'
		],
		stack: ['TypeScript', 'JavaScript', 'OAuth 2.0', 'Microsoft Graph REST API', 'Obsidian API'],
		metrics: [
			{ value: 'Official', label: 'Obsidian core plugin' },
			{ value: 'OAuth + Graph', label: 'OneNote cloud sync' },
			{ value: '#11 / #105 / #177', label: 'Tracked & maintained' }
		],
		links: [
			{ label: 'GitHub Issue #11', href: EXTERNAL_LINKS.obsidianIssue11 },
			{ label: 'GitHub Issue #105', href: EXTERNAL_LINKS.obsidianIssue105 },
			{ label: 'GitHub Issue #177', href: EXTERNAL_LINKS.obsidianIssue177 }
		],
		coverImage: obsidianImporterBanner,
		coverAlt: 'Official Obsidian Importer plugin interface modal and branding',
		gallery: [
			{ image: obsidianImporterBanner, caption: 'Official Obsidian Importer modal in obsidianmd/obsidian-importer' },
			{ image: obsidianBanner, caption: 'Obsidian — local-first Markdown knowledge base' }
		]
	},
	{
		id: 'devtoys',
		index: '04',
		title: 'DevToys',
		shortTitle: 'DevToys',
		period: 'Sep 2021 – 2024',
		category: 'Product Design · 31K+ Stars',
		role: 'Co-Designer & Icon Author',
		accent: '#6f44ca',
		tagline: 'Initial UX collaboration and final shipped icon for the 31K+ GitHub star Windows utility.',
		summary:
			'Collaborated on the initial design direction for DevToys on Windows — crafting the shipped app icon and UX feedback across core developer tool pages.',
		details: [
			'Partnered early in DevToys’ creation (September 2021) to establish a cohesive Windows 11 Fluent Design feel across converters, encoders, formatters, and generators.',
			'Designed the final shipped DevToys app icon (the signature angled purple code brackets) and refined page layouts to stay aligned with WinUI guidelines.',
			'DevToys grew to over 31,000 GitHub stars and a 4.9 Microsoft Store rating across 3,500+ reviews.'
		],
		stack: ['Fluent Design', 'WinUI', 'Iconography', 'Product UX'],
		metrics: [
			{ value: '31,000+', label: 'GitHub stars' },
			{ value: '4.9 ★', label: '3,500+ Microsoft Store reviews' },
			{ value: 'Shipped', label: 'Official app icon' }
		],
		links: [
			{ label: 'DevToys Designers README', href: EXTERNAL_LINKS.devtoysDesigners }
		],
		coverImage: devtoysBanner,
		coverAlt: 'DevToys split light and dark Windows 11 Fluent UI showcase',
		gallery: [
			{ image: devtoysBanner, caption: 'DevToys Fluent light and dark modes running on Windows 11' },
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
		tagline: 'Full UX/UI direction, interaction design, and Store branding for a native Windows GitHub client.',
		summary:
			'Designed the UX/UI, interaction patterns, bug testing, and Microsoft Store branding for JitHub — featured on Nerocui’s blog when I was 13 years old.',
		details: [
			'Crafted multi-tab repository browsing, syntax-highlighted code viewer, issue & pull-request triage filters, and activity feeds using native Windows 11 Mica and TabView patterns.',
			'Created both Light and Dark themes along with the purple bowler-hat Octocat branding and Microsoft Store promotional cover art.',
			'Worked alongside author Nero Cui on interaction flows and prerelease QA testing ahead of the Windows launch.'
		],
		stack: ['UWP', 'WinUI', 'XAML', 'Fluent Mica', 'Store Branding'],
		metrics: [
			{ value: 'Age 13', label: 'Designed from Poland' },
			{ value: 'Light + Dark', label: 'Complete Mica UI system' },
			{ value: 'UWP Native', label: 'Tabbed GitHub workspace' }
		],
		links: [
			{ label: 'Nerocui Announcement Post', href: EXTERNAL_LINKS.jithubBlog }
		],
		coverImage: jithubHero,
		coverAlt: 'JitHub light and dark mode application screens around the JitHub logo',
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
		category: 'Press Feature · Age 12',
		role: 'Concept Designer',
		accent: '#c27803',
		tagline: 'Tabbed Fluent File Explorer with nested folders & tags — covered by The Verge and Neowin.',
		summary:
			'Reimagined Windows File Explorer at age 12 with browser tabs, nested sidebar trees, drive capacity bars, and color tags. Featured in The Verge and Neowin.',
		details: [
			'Proposed multi-tab file browsing, expandable nested tree views inside the navigation pane, pinned cloud drives (OneDrive & Google Drive), and user-defined color tags years before Windows 11 shipped tabs.',
			'Tom Warren at The Verge called it "the best Windows File Explorer design concept I’ve ever seen", sparking widespread community discussion across Reddit and tech press.',
			'Designed with crisp Fluent Acrylic sidebars, unified top command bars, and clear visual hierarchy.'
		],
		stack: ['Fluent Design', 'Acrylic', 'Figma', 'Information Architecture'],
		metrics: [
			{ value: 'Age 12', label: 'Published April 2021' },
			{ value: 'The Verge', label: 'Featured by Tom Warren' },
			{ value: 'Neowin', label: 'Front-page Windows press' }
		],
		links: [
			{ label: 'The Verge Feature', href: EXTERNAL_LINKS.vergeExplorer },
			{ label: 'Neowin Article', href: EXTERNAL_LINKS.neowinExplorer }
		],
		coverImage: fileExplorerTabs,
		coverAlt: 'Windows File Explorer Fluent Design concept with Home tab, drive cards, and color tags',
		gallery: [
			{ image: fileExplorerTabs, caption: 'Home view with tabbed navigation, drive usage bars, and recent files' },
			{ image: fileExplorerNested, caption: 'Wallpapers folder showing nested tree expansion and command bar' },
			{ image: pressVergeExplorer, caption: 'Featured on The Verge — April 15, 2021' }
		]
	},
	{
		id: 'dark-task-manager',
		index: '07',
		title: 'Dark Task Manager',
		shortTitle: 'Task Manager',
		period: 'August 2021',
		category: 'Press Feature · Windows 11',
		role: 'Concept Designer',
		accent: '#0284c7',
		tagline: 'Windows 11 dark-mode Task Manager concept featured on Neowin ahead of official support.',
		summary:
			'Designed a native dark-mode Task Manager with Mica materials, Segoe UI Variable typography, and high-contrast CPU/GPU telemetry graphs — covered on Neowin.',
		details: [
			'When early Windows 11 builds still rendered Task Manager in bright white, I designed a cohesive dark-theme rework with Mica translucency and accent-coded telemetry strips.',
			'Replaced dense legacy tabs with clean top navigation (Performance, Processes, Startup, Users, Services) and readable per-device sparklines for CPU, Memory, SSD, Wi-Fi, and RTX GPU.',
			'Covered by Neowin in July 2021 ("New Windows 11 concept shows what Task Manager with dark mode could look like") prior to Microsoft shipping native dark mode.'
		],
		stack: ['Windows 11 Mica', 'Segoe UI Variable', 'Telemetry Graphs', 'Figma'],
		metrics: [
			{ value: 'Aug 2021', label: 'Before Win11 22H2' },
			{ value: 'Neowin', label: 'Editorial press coverage' },
			{ value: '5 Metrics', label: 'CPU · RAM · SSD · Net · GPU' }
		],
		links: [
			{ label: 'Neowin Article', href: EXTERNAL_LINKS.neowinTaskMgr }
		],
		coverAlt: 'Dark mode Windows 11 Task Manager concept showing CPU telemetry graph and sidebar metrics',
		customVisual: 'taskmgr',
		gallery: []
	},
	{
		id: 'airplane-labs',
		index: '08',
		title: 'Airplane & Native Windows Labs',
		shortTitle: 'Airplane & Labs',
		period: '2021 – 2026',
		category: 'Browser · WinRT · Concepts',
		role: 'Designer & Native Developer',
		accent: '#372bad',
		tagline: 'Airplane WebView2 browser, Windows Recovery, Material You & Retro concepts, C++/WinRT & Game Bar widgets.',
		summary:
			'A collection of shipped experiments and deep systems work: a Fluent WebView2 browser, Windows system concepts, C++/WinRT Direct2D widgets, SwiftUI, and Godot.',
		details: [
			'Airplane Browser (2021–2022): Built a fast Fluent UWP browser powered by WebView2 with clean top tab chrome, reading mode, note tools, and focus mode.',
			'System Concepts & Press: Designed Windows Recovery (July 2021), Windows 11 x Material You (March 2022, covered internationally), and Windows 11 Retro (April Fools 2022).',
			'Freelance & Native APIs: Built C++/WinRT DirectX + Direct2D Xbox Game Bar widgets, Swish/Stock Desktop Widget Store refresh, Food Radar (Swift Student Challenge 2026), and led a small Godot game dev team during a Spring 2026 internship in Portugal.'
		],
		stack: ['WebView2', 'C++/WinRT', 'DirectX + Direct2D', 'Xbox Game Bar', 'SwiftUI', 'Godot'],
		metrics: [
			{ value: 'WebView2', label: 'Airplane Fluent browser' },
			{ value: 'C++/WinRT', label: 'Direct2D Game Bar widgets' },
			{ value: 'Swift + Godot', label: 'Challenge & 2026 internship' }
		],
		links: [],
		coverImage: airplaneHero,
		coverAlt: 'Airplane WebView2 browser running on Windows 11 with Fluent glass chrome',
		gallery: [
			{ image: airplaneHero, caption: 'Airplane browser — Fluent UWP WebView2 start page on Windows 11' },
			{ image: airplaneGoogle, caption: 'Airplane rendering live web content with minimal chrome' },
			{ image: airplaneMenu, caption: 'Quick tools menu: Reading Mode, Note, Incognito, and Focus' },
			{ image: windowsRecovery, caption: 'Windows Recovery Environment (WinRE) Fluent dark concept (July 2021)' }
		]
	}
];
