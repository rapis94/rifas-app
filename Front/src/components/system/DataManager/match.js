export const norm = (v) =>
    (v ?? "")
        .toString()
        .toLowerCase()
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
        .trim();

export const match = (value, query) => {
    return !norm(query) || norm(value).includes(norm(query));
} 