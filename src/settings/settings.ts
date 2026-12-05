import type { ExclusionRule } from "../scanner/exclusions";
import type { ScannerId } from "../scanner/Issue";
import { SCANNER_IDS } from "../scanner/Issue";

export type DuplicateKeepMode = "always-ask" | "automatic";

export type InspectorSettings = {
	exclusionRules: ExclusionRule[];
	enabledScanners: Record<ScannerId, boolean>;
	enableFixActions: boolean;
	duplicateKeepMode: DuplicateKeepMode;
	largeMarkdownBytes: number;
	largeAttachmentBytes: number;
	ignoredLargeMarkdownFrontmatterKeys: string[];
	ignoredLargeMarkdownPathPatterns: string[];
	duplicateHashMaxBytes: number;
	lowUsageTagThreshold: number;
	emptyNoteWordThreshold: number;
	watchedTags: string[];
	ignoredIssueFingerprints: string[];
	ignoredFolders: string[];
	ignoredFoldersByScanner: Record<ScannerId, string[]>;
	ignoreUnresolvedNoteLinks: boolean;
	ignoredProperties: string[];
	/** Hours after which a startup check may run one read-only scan. 0 disables. */
	automaticScanIntervalHours: number;
	/** Whether automatic scans may include the external-link scanner. */
	automaticScanNetworkChecks: boolean;
	exportAfterScan: boolean;
	reportFolderPath: string;
};

export function createEmptyIgnoredFoldersByScanner(): Record<ScannerId, string[]> {
	const result = {} as Record<ScannerId, string[]>;
	for (const id of SCANNER_IDS) {
		result[id] = [];
	}
	return result;
}

export const DEFAULT_SETTINGS: InspectorSettings = {
	exclusionRules: [],
	enabledScanners: Object.fromEntries(
		SCANNER_IDS.map((id) => [id, id !== "external-links"]),
	) as Record<ScannerId, boolean>,
	enableFixActions: true,
	duplicateKeepMode: "always-ask",
	largeMarkdownBytes: 100 * 1024,
	largeAttachmentBytes: 5 * 1024 * 1024,
	ignoredLargeMarkdownFrontmatterKeys: ["excalidraw-plugin"],
	ignoredLargeMarkdownPathPatterns: [],
	duplicateHashMaxBytes: 1024 * 1024,
	lowUsageTagThreshold: 2,
	emptyNoteWordThreshold: 5,
	watchedTags: [],
	ignoredIssueFingerprints: [],
	ignoredFolders: [],
	ignoredFoldersByScanner: createEmptyIgnoredFoldersByScanner(),
	ignoreUnresolvedNoteLinks: false,
	ignoredProperties: [],
	automaticScanIntervalHours: 0,
	automaticScanNetworkChecks: false,
	exportAfterScan: false,
	reportFolderPath: "Vault Inspector Reports",
};
