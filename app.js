const form = document.getElementById("patch-form");
const fileInput = document.getElementById("file-input");
const filenameInput = document.getElementById("filename-input");
const patchSelect = document.getElementById("patch-select");
const patchHint = document.getElementById("patch-hint");
const supportedVersion = document.getElementById("supported-version");
const noteBox = document.getElementById("note-box");
const noteLabel = document.getElementById("note-label");
const noteText = document.getElementById("note-text");
const noteLink = document.getElementById("note-link");
const patchSupportList = document.getElementById("patch-support-list");
const selectedFileName = document.getElementById("file-name");
const dryRunInput = document.getElementById("dry-run");
const overwriteInput = document.getElementById("overwrite");
const statusCard = document.getElementById("status");
const statusMessage = document.getElementById("status-message");
const patchList = document.getElementById("patch-list");
const downloadLink = document.getElementById("download-link");

const Patches = {
	"IDMan.exe": {
		"patches": [
			[//Patch 01
				"50 8b 0d ?? ?? ?? ?? 51 ff 15 ?? ?? ?? ?? 85 c0 ?? ?? ?? ?? ?? ?? c6 85 4f f5 ff ff 01",
				"50 8b 0d ?? ?? ?? ?? 51 ff 15 ?? ?? ?? ?? 33 c0 ?? ?? ?? ?? ?? ?? c6 85 4f f5 ff ff 01",
			],
			[//Patch 02
				"89 5D D4 89 5D FC A1 ?? ?? ?? ?? F7 D8 1B C0 83 E0 0F 83 C0 0F",
				"89 5D D4 89 5D FC A1 ?? ?? ?? ?? F7 D8 1B C0 b8 ff ff ff f7 90",
			],
			[//Patch 03
				"C6 45 FC 03 39 1D ?? ?? ?? ?? 74 ?? 8B 0D ?? ?? ?? ?? 51",
				"C6 45 FC 03 39 1D ?? ?? ?? ?? EB ?? 8B 0D ?? ?? ?? ?? 51",
			],
			[//Patch 04
				"8D ?? ?? ?? E8 ?? ?? ?? ?? 84 C0 74 ?? 80 7C 24 07 00 75 ?? C7 44 24 14 FF FF FF FF 8D",
				"8D ?? ?? ?? E8 ?? ?? ?? ?? 84 C0 EB ?? 80 7C 24 07 00 75 ?? C7 44 24 14 FF FF FF FF 8D",
			],
			[//Patch 05
				"?? FF 68 ?? ?? ?? ?? 64 A1 00 00 00 00 50 81 EC 64 01 00 00 A1 ?? ?? ?? ?? 33 C4 89 84 24 60 01 00 00 53 56",
				"C3 FF 68 ?? ?? ?? ?? 64 A1 00 00 00 00 50 81 EC 64 01 00 00 A1 ?? ?? ?? ?? 33 C4 89 84 24 60 01 00 00 53 56",
			],
			[//Patch 06
				"?? FF 68 ?? ?? ?? ?? 64 A1 00 00 00 00 50 81 EC C4 01 00 00 A1 ?? ?? ?? ?? 33 C4 89 84 24 ?? 01 00 00 53 55 56",
				"C3 90 68 ?? ?? ?? ?? 64 A1 00 00 00 00 50 81 EC C4 01 00 00 A1 ?? ?? ?? ?? 33 C4 89 84 24 ?? 01 00 00 53 55 56",
			],
			[//Patch 07
				"55 8B EC 83 E4 F8 6A FF 68 ?? ?? ?? ?? 64 A1 00 00 00 00 50 81 EC CC 01 00 00",
				"C3 8B EC 83 E4 F8 6A FF 68 ?? ?? ?? ?? 64 A1 00 00 00 00 50 81 EC CC 01 00 00",
			],
			[//Patch 08
				"40 84 C9 75 ?? 2B C2 83 F8 02 0F 85 ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 C0",
				"40 84 C9 75 ?? 2B C2 83 F8 02 90 E9 ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 C0",
			],
			[//Patch 09
				"C6 44 24 0F 00 E8 ?? ?? ?? ?? 84 C0 74 ?? 80 7C ?? ?? ??",
				"C6 44 24 0F 00 E8 ?? ?? ?? ?? 84 C0 EB ?? 80 7C ?? ?? ??",
			],
			[//Patch 10
				"CC CC 6A FF 68 ?? ?? ?? ?? ?? A1 00 00 00 00 50 83 EC ?? A1 ?? ?? ?? ?? 33 C4 89 44 ?? ?? 53 56 57 A1 ?? ?? ?? ?? 33 C4 50 8D 44 ?? ?? ?? A3 00 00 00 00 8B ?? E8 ?? ?? ?? ?? 8B",
				"CC CC 90 C3 68 ?? ?? ?? ?? ?? A1 00 00 00 00 50 83 EC ?? A1 ?? ?? ?? ?? 33 C4 89 44 ?? ?? 53 56 57 A1 ?? ?? ?? ?? 33 C4 50 8D 44 ?? ?? ?? A3 00 00 00 00 8B ?? E8 ?? ?? ?? ?? 8B",
			],
			[//Patch 11
				"01 00 00 00 01 00 00 00 1E 00 00 00",
				"01 00 00 00 00 00 00 00 FF FF FF 7F",
			],
			[//Patch 12
				"?? ?? ?? ?? 75 54 C7 05 ?? ?? ?? 00 ?? 00 00 00 8D 95 EC 03 00 00",
				"?? ?? ?? ?? 90 90 C7 05 ?? ?? ?? 00 01 00 00 00 8D 95 EC 03 00 00",
			],
			[//Patch 13
				"53 8D 8D ?? FC FF FF E8 ?? ?? 0C 00 C6 45 FC ??",
				"53 8D 8D ?? FC FF FF 90 90 90 90 90 C6 45 FC ??",
			],
			[//Patch 14
				"8D 4C 24 18 E8 ?? ?? ?? ?? 3B EB 74 09 8B 4C 24 34 E8 F4 F1 FF FF 8B 8C 24 DC 00 00 00 64 89 0D 00 00 00 00 59 5F 5E 5D 5B 8B 8C 24 C4 00 00 00 33 CC E8 ?? ?? ?? ?? 81 C4 D4 00 00 00 C3",
				"8D 4C 24 18 E8 ?? ?? ?? ?? 3B EB 74 09 90 90 90 90 90 90 90 90 90 8B 8C 24 DC 00 00 00 64 89 0D 00 00 00 00 59 5F 5E 5D 5B 8B 8C 24 C4 00 00 00 33 CC E8 ?? ?? ?? ?? 81 C4 D4 00 00 00 C3",
			],
			[//Patch 15
				"?? ?? ?? 00 85 C0 74 0C 8B CE E8 ?? ?? FF FF E9 ??",
				"?? ?? ?? 00 85 C0 EB 0C 90 90 90 90 90 90 90 E9 ??",
			],
			[//Patch 16
				"EB 1E 83 7C 24 24 06 75 21 83 3D ?? ?? ?? 00 00 75 18",
				"EB 1E 83 7C 24 24 06 EB 21 83 3D ?? ?? ?? 00 00 75 18",
			],
			[//Patch 17
				"E8 ?? ?? ?? ?? F6 86 84 00 00 00 08 75 ?? 83 3D ?? ?? ?? ?? 00 74 ?? E8 ?? ?? ?? ?? 85 C0 0F 84 ?? ?? ?? ??",
				"E8 ?? ?? ?? ?? F6 86 84 00 00 00 08 EB ?? 83 3D ?? ?? ?? ?? 00 74 ?? E8 ?? ?? ?? ?? 85 C0 0F 84 ?? ?? ?? ??"
			]
		],
		"minSupported": "6.42.63",
		"maxSupported": "6.43.19",
		"note": {
			"text": "If this is your first time using the IDM patcher, run the desktop patcher (Python script or EXE) first to update the Windows registry. The web patcher only modifies the executable.",
			"level": "warning",
			"link": {
				"href": "https://github.com/Th3C0D3R/IDM-Unlock-Script",
				"label": "IDM desktop patcher on GitHub"
			}
		}
	}
	,
	"WinRAR.exe": {
		"patches": [
			[
				"CC CC CC 88 0D ?? ?? ?? ?? C3 CC ?? 89 ?? ?? 08 ?? 89 ?? ?? 10 ?? 89 ?? ?? 18",
				"CC CC CC C6 05 (??-1) ?? ?? ?? 01 C3 ?? 89 ?? ?? 08 ?? 89 ?? ?? 10 ?? 89 ?? ?? 18"
			]
		],
		"minSupported": "7.23",
		"maxSupported": "7.23",
		"note": { "text": "", "level": "info" }
	}
};

const noteLevelLabels = {
	info: "Info",
	warning: "Warning",
	important: "Important",
	fatal: "Fatal",
};

for (const [patchName, patchSet] of Object.entries(Patches)) {
	const row = document.createElement("tr");
	const nameCell = document.createElement("th");
	const versionCell = document.createElement("td");
	nameCell.scope = "row";
	nameCell.textContent = patchName;
	versionCell.textContent = `${patchSet.minSupported} – ${patchSet.maxSupported}`;
	row.append(nameCell, versionCell);
	patchSupportList.appendChild(row);
}

for (const patchName of Object.keys(Patches)) {
	const option = document.createElement("option");
	option.value = patchName;
	option.textContent = patchName;
	patchSelect.appendChild(option);
}

function findPatchForFile(fileName) {
	const normalizedName = fileName.toLocaleLowerCase();
	return Object.keys(Patches).find(
		(patchName) => patchName.toLocaleLowerCase() === normalizedName,
	);
}

function updateSelectedPatch(patchName, matchedFile) {
	const patchSet = Patches[patchName];
	supportedVersion.textContent = `${patchSet.minSupported} – ${patchSet.maxSupported}`;
	const note = patchSet.note;
	const text = note?.text?.trim() ?? "";
	const level = Object.hasOwn(noteLevelLabels, note?.level) ? note.level : "info";
	const link = note?.link;
	noteLabel.textContent = `Note · ${noteLevelLabels[level]}`;
	noteText.textContent = text;
	noteLink.textContent = link?.label ?? "";
	noteLink.hidden = !link;
	if (link) {
		noteLink.href = link.href;
	} else {
		noteLink.removeAttribute("href");
	}
	noteBox.dataset.level = level;
	noteBox.hidden = !text;
	patchHint.textContent = matchedFile
		? `Matched ${matchedFile} to the ${patchName} patch set.`
		: `The ${patchName} patch set will be used.`;
}

function parsePattern(pattern) {
	const bytes = [];
	const mask = [];
	const expressions = [];

	for (const token of pattern.trim().split(/\s+/).filter(Boolean)) {
		if (token === "??") {
			bytes.push(0);
			mask.push(0);
			expressions.push(null);
			continue;
		}

		const expressionMatch = token.match(/^\(\?\?([+-])(\d+)\)$/);
		if (expressionMatch) {
			bytes.push(0);
			mask.push(0);
			expressions.push({
				operator: expressionMatch[1],
				value: BigInt(expressionMatch[2]),
			});
			continue;
		}

		if (!/^[+-]?(?:0[xX])?[0-9a-fA-F]+$/.test(token)) {
			throw new Error(`Invalid pattern token: ${token}`);
		}

		const byte = Number.parseInt(token, 16);
		if (!Number.isInteger(byte) || byte < 0 || byte > 0xff) {
			throw new Error(`Invalid byte value: ${token}`);
		}

		bytes.push(byte);
		mask.push(1);
		expressions.push(null);
	}

	return {
		bytes: Uint8Array.from(bytes),
		mask: Uint8Array.from(mask),
		expressions,
	};
}

function findMatches(data, searchBytes, searchMask) {
	const positions = [];
	const patLen = searchBytes.length;
	const limit = data.length - patLen + 1;

	for (let i = 0; i < limit; i += 1) {
		let matched = true;

		for (let j = 0; j < patLen; j += 1) {
			if (searchMask[j] && data[i + j] !== searchBytes[j]) {
				matched = false;
				break;
			}
		}

		if (matched) positions.push(i);
	}

	return positions;
}

function scanPattern(data, searchBytes, searchMask) {
	return findMatches(data, searchBytes, searchMask).length;
}

function applyPatch(data, searchBytes, searchMask, replaceBytes, replaceMask, replaceExpressions) {
	const patched = new Uint8Array(data);
	const patLen = searchBytes.length;
	const positions = findMatches(patched, searchBytes, searchMask);

	for (const i of positions) {
		const originalSlice = patched.slice(i, i + patLen);

		for (let j = 0; j < patLen; j += 1) {
			if (replaceMask[j]) {
				patched[i + j] = replaceBytes[j];
			} else if (replaceExpressions[j]) {
				const { operator, value } = replaceExpressions[j];
				const delta = operator === "+" ? value : -value;
				patched[i + j] = Number(
					((BigInt(originalSlice[j]) + delta) % 256n + 256n) % 256n,
				);
			}
		}
	}

	return { data: patched, count: positions.length };
}

function buildPatchMap(patchName) {
	return Patches[patchName].patches.map(([search, replace]) => ({
		search: parsePattern(search),
		replace: parsePattern(replace),
	}));
}

function runPatch(arrayBuffer, patchName, dryRun = false) {
	const patchMap = buildPatchMap(patchName);
	let totalMatches = 0;
	const patchResults = [];
	let output = new Uint8Array(arrayBuffer);

	for (let idx = 0; idx < patchMap.length; idx += 1) {
		const { search, replace } = patchMap[idx];

		if (search.bytes.length !== replace.bytes.length) {
			throw new Error(`Patch ${idx + 1} pattern length mismatch`);
		}

		if (dryRun) {
			const count = scanPattern(output, search.bytes, search.mask);
			patchResults.push({ patch: idx + 1, count });
			totalMatches += count;
			continue;
		}

		const { data: patched, count } = applyPatch(
			output,
			search.bytes,
			search.mask,
			replace.bytes,
			replace.mask,
			replace.expressions,
		);

		output = patched;
		patchResults.push({ patch: idx + 1, count });
		totalMatches += count;
	}

	return { output, patchResults, totalMatches };
}

function setStatus(text, isError = false) {
	statusMessage.textContent = text;
	statusCard.classList.toggle("error", isError);
	statusCard.classList.remove("hidden");
}

let downloadUrl;

function clearResults() {
	patchList.innerHTML = "";
	downloadLink.classList.add("hidden");
	if (downloadUrl) {
		URL.revokeObjectURL(downloadUrl);
		downloadUrl = undefined;
	}
}

function renderResults(response) {
	clearResults();

	if (!response.success) {
		setStatus(response.error || "Unexpected error", true);
		return;
	}

	const summary = response.dryRun
		? `Dry run finished. ${response.totalMatches} total match(es) found.`
		: `Patched successfully. ${response.totalMatches} change(s) applied.`;

	setStatus(summary);

	response.patchResults.forEach((item) => {
		const row = document.createElement("div");
		row.className = "patch-item";
		row.innerHTML = `<span>Patch ${item.patch}</span><strong>${item.count} match(s)</strong>`;
		patchList.appendChild(row);
	});

	if (!response.dryRun && response.fileBase64) {
		const outputName = response.outputFileName || "patched.exe";
		const blob = b64ToBlob(response.fileBase64, "application/octet-stream");
		downloadUrl = URL.createObjectURL(blob);
		downloadLink.href = downloadUrl;
		downloadLink.textContent = `Download ${outputName}`;
		downloadLink.download = outputName;
		downloadLink.classList.remove("hidden");
	}
}

function b64ToBlob(base64, mime) {
	const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
	return new Blob([bytes], { type: mime });
}

form.addEventListener("submit", async (event) => {
	event.preventDefault();
	const file = fileInput.files[0];

	if (!file) {
		setStatus("Choose an executable to patch.", true);
		return;
	}

	const patchName = patchSelect.value;
	if (!Object.hasOwn(Patches, patchName)) {
		setStatus("Choose an available patch set.", true);
		return;
	}

	const fileName = filenameInput.value.trim() || file.name;
	if (!fileName) {
		setStatus("A valid file name is required.", true);
		return;
	}

	setStatus("Patching locally in the browser...");
	clearResults();

	try {
		const arrayBuffer = await file.arrayBuffer();
		const { output, patchResults, totalMatches } = runPatch(
			arrayBuffer,
			patchName,
			dryRunInput.checked,
		);
		const outputFileName = fileName
			? overwriteInput.checked
				? fileName
				: `${fileName.replace(/\.[^/.]+$/, "")}.exe`
			: "patched.exe";

		const response = {
			success: true,
			dryRun: Boolean(dryRunInput.checked),
			totalMatches,
			patchResults,
			outputFileName,
		};

		if (!dryRunInput.checked) {
			response.fileBase64 = arrayBufferToBase64(output.buffer);
		}

		renderResults(response);
	} catch (error) {
		setStatus(error.message || "Patch failed.", true);
	}
});

function arrayBufferToBase64(buffer) {
	let binary = "";
	const bytes = new Uint8Array(buffer);
	const chunkSize = 0x8000;

	for (let i = 0; i < bytes.length; i += chunkSize) {
		binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
	}

	return btoa(binary);
}

fileInput.addEventListener("change", () => {
	const file = fileInput.files[0];
	if (file) {
		selectedFileName.textContent = file.name;
		const matchedPatch = findPatchForFile(file.name);
		if (matchedPatch) {
			patchSelect.value = matchedPatch;
			updateSelectedPatch(matchedPatch, file.name);
		} else {
			updateSelectedPatch(patchSelect.value);
			patchHint.textContent = `No filename match found. The selected ${patchSelect.value} patch set will be used.`;
		}
		setStatus(
			matchedPatch
				? `Detected ${matchedPatch} from the executable filename.`
				: `No matching patch set found for ${file.name}; ${patchSelect.value} is selected.`,
		);
	}
});

patchSelect.addEventListener("change", () => {
	updateSelectedPatch(patchSelect.value);
});

updateSelectedPatch(patchSelect.value);
