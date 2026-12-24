/**
 * Parses the grid area of a module. Used by the server to validate the config and by the client to place the module.
 * @param {string} value - Grid lines as "rowStart / columnStart / rowEnd / columnEnd".
 * @param {{rows: number, columns: number}} size - Number of rows and columns of the grid.
 * @returns {string | null} The normalized area, or null when it is invalid or does not fit into the grid.
 */
const parseGridArea = (value, { rows, columns }) => {
	if (typeof value !== "string") {
		return null;
	}

	const match = (/^\s*(\d+)\s*\/\s*(\d+)\s*\/\s*(\d+)\s*\/\s*(\d+)\s*$/).exec(value);
	if (!match) {
		return null;
	}

	const [rowStart, columnStart, rowEnd, columnEnd] = match.slice(1).map(Number);
	const fits = (start, end, tracks) => start >= 1 && end > start && end <= Number(tracks) + 1;

	return fits(rowStart, rowEnd, rows) && fits(columnStart, columnEnd, columns) ? `${rowStart} / ${columnStart} / ${rowEnd} / ${columnEnd}` : null;
};

export { parseGridArea };
