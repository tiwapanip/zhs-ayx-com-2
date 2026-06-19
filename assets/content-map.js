// assets/content-map.js
// Site content sections, keywords, and search/filter utilities

const contentMap = {
  site: "zhs-ayx.com",
  keywords: ["ayx", "guide", "tutorials", "resources"],
  sections: [
    {
      id: "home",
      title: "首页",
      tags: ["ayx", "welcome"],
      content: "欢迎来到 zhs-ayx.com 的首页。"
    },
    {
      id: "about",
      title: "关于我们",
      tags: ["ayx", "info"],
      content: "这里提供与 ayx 相关的各种资源。"
    },
    {
      id: "services",
      title: "服务",
      tags: ["ayx", "help"],
      content: "探索我们的 ayx 服务目录。"
    },
    {
      id: "contact",
      title: "联系",
      tags: ["ayx", "support"],
      content: "通过 ayx 方式与我们取得联系。"
    }
  ]
};

function filterByKeywords(sections, keywords) {
  if (!Array.isArray(sections) || !Array.isArray(keywords)) return [];
  const lowerKeywords = keywords.map(k => k.toLowerCase());
  return sections.filter(section => {
    if (!section.tags || !Array.isArray(section.tags)) return false;
    const lowerTags = section.tags.map(t => t.toLowerCase());
    return lowerKeywords.some(kw => lowerTags.includes(kw));
  });
}

function searchSections(sections, query) {
  if (!Array.isArray(sections) || typeof query !== "string") return [];
  const lowerQuery = query.toLowerCase().trim();
  if (lowerQuery === "") return sections;
  return sections.filter(section => {
    const titleLower = (section.title || "").toLowerCase();
    const contentLower = (section.content || "").toLowerCase();
    const tagsLower = (section.tags || []).map(t => t.toLowerCase());
    return (
      titleLower.includes(lowerQuery) ||
      contentLower.includes(lowerQuery) ||
      tagsLower.some(tag => tag.includes(lowerQuery))
    );
  });
}

function getSectionById(sections, id) {
  if (!Array.isArray(sections) || typeof id !== "string") return null;
  return sections.find(section => section.id === id) || null;
}

function getAllTags(sections) {
  if (!Array.isArray(sections)) return [];
  const tagSet = new Set();
  sections.forEach(section => {
    if (Array.isArray(section.tags)) {
      section.tags.forEach(tag => tagSet.add(tag));
    }
  });
  return Array.from(tagSet);
}

// Example usage (commented out for module integration):
// const filtered = filterByKeywords(contentMap.sections, ["ayx"]);
// const searched = searchSections(contentMap.sections, "服务");
// const byId = getSectionById(contentMap.sections, "about");
// const allTags = getAllTags(contentMap.sections);
// console.log({ filtered, searched, byId, allTags });

export { contentMap, filterByKeywords, searchSections, getSectionById, getAllTags };