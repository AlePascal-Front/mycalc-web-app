/**
 * utility function that watches for changes made to an element in the DOM and logs changes
 * @param {string[]} selectorList - classes to watch out a mutation for 
 * @param {number} ms - time in miliseconds for which to wait between notifications 
 * @returns 
 */
function watchMutationsFor(
  selectorList = [
    ".main__calc-container",
    ".main__operation-button",
    ".main__num-button",
  ],
  ms = 5000
) {
  const targets = selectorList.flatMap((s) =>
    Array.from(document.querySelectorAll(s))
  );
  const obs = new MutationObserver((mutations) => {
    mutations.forEach((m) => {
      if (m.type === "attributes" && m.attributeName === "class") {
        console.log(
          "[Mutation] target:",
          m.target,
          "old:",
          m.oldValue,
          "new:",
          m.target.className
        );
      }
    });
  });
  targets.forEach((t) =>
    obs.observe(t, {
      attributes: true,
      attributeOldValue: true,
      attributeFilter: ["class"],
    })
  );
  setTimeout(() => {
    obs.disconnect();
    console.log("Observer stoppped");
  }, ms);
  return obs;
}

export { watchMutationsFor };
