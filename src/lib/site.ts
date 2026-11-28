// The facts about Walka that more than one page needs: names and addresses.
// The download links are the ones Walka's own README uses. They always give
// the files of the latest release.

export const WALKA_REPO = 'https://github.com/AntonyPerez0/walka-addon';
export const WEBSITE_REPO = 'https://github.com/AntonyPerez0/walka-website';

const latest = `${WALKA_REPO}/releases/latest/download`;

export const DOWNLOADS = {
	windows: `${latest}/Walka.exe`,
	macAppleSilicon: `${latest}/Walka-mac-apple-silicon.zip`,
	macIntel: `${latest}/Walka-mac-intel.zip`,
	addon: `${latest}/Walka-addon.zip`,
	checksums: `${latest}/SHA256SUMS.txt`,
	virusScan: `${latest}/virus-scan.json`
} as const;

export const LINKS = {
	repo: WALKA_REPO,
	readme: `${WALKA_REPO}#readme`,
	// sections of Walka's docs, by their headings
	isThisAllowed: `${WALKA_REPO}/blob/HEAD/docs/HOW-IT-WORKS.md#is-this-allowed`,
	troubleshooting: `${WALKA_REPO}/blob/HEAD/docs/TROUBLESHOOTING.md#troubleshooting`,
	walkaAccount: `${WALKA_REPO}/blob/HEAD/docs/WALKA-ACCOUNT.md#your-walka-account-on-walkadev`,
	install: `${WALKA_REPO}/blob/HEAD/docs/INSTALL.md`,
	using: `${WALKA_REPO}/blob/HEAD/docs/USING.md`,
	updates: `${WALKA_REPO}/blob/HEAD/docs/USING.md#updates`,
	treadmills: `${WALKA_REPO}/blob/HEAD/docs/TREADMILLS.md#which-treadmills-work`,
	heartRate: `${WALKA_REPO}/blob/HEAD/docs/HEART-RATE.md`,
	heartRateNetwork: `${WALKA_REPO}/blob/HEAD/docs/HEART-RATE.md#heart-rate-over-the-local-network`,
	onlyWhenAsked: `${WALKA_REPO}/blob/HEAD/docs/SAFETY.md#one-exception-for-pads-that-only-report-when-asked`,
	demoVideo: `${WALKA_REPO}/blob/HEAD/docs/demo/walka-demo.mp4`,
	myTreadmill: `${WALKA_REPO}/issues/new?template=my-treadmill.yml`,
	myHeartRateSensor: `${WALKA_REPO}/issues/new?template=my-heart-rate-sensor.yml`,
	releases: `${WALKA_REPO}/releases`,
	latestRelease: `${WALKA_REPO}/releases/latest`,
	issues: `${WALKA_REPO}/issues`,
	disclaimer: `${WALKA_REPO}/blob/HEAD/DISCLAIMER.md`,
	safety: `${WALKA_REPO}/blob/HEAD/docs/SAFETY.md`,
	hardware: `${WALKA_REPO}/blob/HEAD/docs/HARDWARE.md`,
	protocol: `${WALKA_REPO}/blob/HEAD/docs/PROTOCOL.md`,
	checklist: `${WALKA_REPO}/blob/HEAD/docs/IN-GAME-CHECKLIST.md`,
	security: `${WALKA_REPO}/blob/HEAD/SECURITY.md`,
	reportVulnerability: `${WALKA_REPO}/security/advisories/new`,
	thirdParty: `${WALKA_REPO}/blob/HEAD/THIRD-PARTY-NOTICES.md`,
	licence: `${WALKA_REPO}/blob/HEAD/LICENSE`,
	build: `${WALKA_REPO}/actions/workflows/ci.yml`,
	// where anyone can have a downloaded file scanned
	virusTotal: 'https://www.virustotal.com/gui/home/upload',
	websiteRepo: WEBSITE_REPO,
	websiteIssues: `${WEBSITE_REPO}/issues`
} as const;
