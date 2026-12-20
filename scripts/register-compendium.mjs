// Register only pages missing from the ru-ru rulebook. Babele merges translations
// into the existing system pack; no copies of journal documents are installed.
Hooks.once("babele.init", babele => {
  if (game.system.id !== "crucible") return;
  babele.register({ module: "crucible-ru", lang: "ru", dirs: ["compendium"] });
});
