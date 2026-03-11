import { useEffect, useMemo, useState } from "react";
import type { Article } from "./backend";
import { Badge } from "./components/ui/badge";
import { Input } from "./components/ui/input";
import { Skeleton } from "./components/ui/skeleton";
import { useActor } from "./hooks/useActor";

const CATEGORY_ICONS: Record<string, string> = {
  "Network & Connectivity": "📶",
  "Billing & Payments": "💳",
  "Recharge & Plans": "🔄",
  "Device & Hardware": "📱",
  "Value Added Services": "⭐",
  "Porting & Number Management": "🔁",
  "Customer Account": "👤",
  "Data & Internet": "🌐",
  "Complaints & Escalations": "📋",
  "Outgoing Call Issues": "📤",
  "Incoming Call Issues": "📥",
  "Special Services": "🆘",
};

const PAGE_SIZE = 20;

type View = "search" | "browse";

function ArticleCard({ article }: { article: Article }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <button
      type="button"
      className="w-full bg-white rounded-xl border border-gray-200 p-4 shadow-sm cursor-pointer active:scale-[0.99] transition-transform text-left"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-start gap-3">
        <span className="shrink-0 bg-amber-400 text-amber-900 font-bold text-xs px-2 py-1 rounded-lg tracking-wide">
          {article.number}
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-gray-900 text-sm leading-snug">
            {article.name}
          </p>
          <span className="inline-block mt-1 text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
            {article.category}
          </span>
          {article.subcategory && (
            <span className="inline-block mt-1 ml-1 text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
              {article.subcategory}
            </span>
          )}
        </div>
        <span className="text-gray-400 text-xs mt-0.5">
          {expanded ? "▲" : "▼"}
        </span>
      </div>

      {expanded && (
        <div className="mt-3 pt-3 border-t border-gray-100 space-y-2">
          {article.vocKeywords.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                VOC Keywords
              </p>
              <div className="flex flex-wrap gap-1">
                {article.vocKeywords.map((k) => (
                  <span
                    key={k}
                    className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full border border-green-200"
                  >
                    {k}
                  </span>
                ))}
              </div>
            </div>
          )}
          {article.hindiKeywords.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                हिंदी Keywords
              </p>
              <div className="flex flex-wrap gap-1">
                {article.hindiKeywords.map((k) => (
                  <span
                    key={k}
                    className="text-xs bg-orange-50 text-orange-700 px-2 py-0.5 rounded-full border border-orange-200"
                  >
                    {k}
                  </span>
                ))}
              </div>
            </div>
          )}
          {article.englishKeywords.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                Keywords
              </p>
              <div className="flex flex-wrap gap-1">
                {article.englishKeywords.map((k) => (
                  <span
                    key={k}
                    className="text-xs bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full border border-purple-200"
                  >
                    {k}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </button>
  );
}

export default function App() {
  const { actor } = useActor();
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [view, setView] = useState<View>("search");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchPage, setSearchPage] = useState(1);
  const [catPage, setCatPage] = useState(1);

  useEffect(() => {
    if (!actor) return;
    Promise.all([actor.getAllArticles(), actor.getCategories()]).then(
      ([arts, cats]) => {
        setArticles(arts);
        setCategories(cats);
        setLoading(false);
      },
    );
  }, [actor]);

  const q = query.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!q) return [];
    return articles.filter((a) => {
      return (
        a.number.toLowerCase().includes(q) ||
        a.name.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        (a.subcategory ?? "").toLowerCase().includes(q) ||
        a.vocKeywords.some((k) => k.toLowerCase().includes(q)) ||
        a.hindiKeywords.some((k) => k.toLowerCase().includes(q)) ||
        a.englishKeywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [articles, q]);

  const categoryArticles = useMemo(() => {
    if (!selectedCategory) return [];
    return articles.filter((a) => a.category === selectedCategory);
  }, [articles, selectedCategory]);

  const pagedSearch = searchResults.slice(0, searchPage * PAGE_SIZE);
  const pagedCat = categoryArticles.slice(0, catPage * PAGE_SIZE);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header
        data-ocid="header.section"
        className="bg-blue-900 text-white sticky top-0 z-20 shadow-lg"
      >
        <div className="px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold leading-none">Mobility KM</h1>
            <p className="text-blue-300 text-xs mt-0.5">
              Knowledge Base · By Mahesh
            </p>
          </div>
          <Badge className="bg-amber-400 text-amber-900 text-xs font-bold">
            {articles.length} Articles
          </Badge>
        </div>

        {/* Search bar */}
        <div className="px-4 pb-3">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
              🔍
            </span>
            <Input
              data-ocid="search.search_input"
              className="pl-9 pr-9 bg-white text-gray-900 border-0 rounded-xl h-10 text-sm placeholder:text-gray-400"
              placeholder="Search article no., name, keyword, हिंदी में खोजें..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchPage(1);
                if (view !== "search") setView("search");
              }}
            />
            {query && (
              <button
                type="button"
                data-ocid="search.button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                onClick={() => setQuery("")}
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Tab bar */}
        <div className="flex border-t border-blue-800">
          <button
            type="button"
            data-ocid="nav.tab"
            className={`flex-1 py-2 text-sm font-medium transition-colors ${
              view === "search"
                ? "text-white border-b-2 border-amber-400"
                : "text-blue-300"
            }`}
            onClick={() => setView("search")}
          >
            🔍 Search
          </button>
          <button
            type="button"
            data-ocid="nav.tab"
            className={`flex-1 py-2 text-sm font-medium transition-colors ${
              view === "browse"
                ? "text-white border-b-2 border-amber-400"
                : "text-blue-300"
            }`}
            onClick={() => {
              setView("browse");
              setSelectedCategory(null);
            }}
          >
            📂 Browse
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 px-4 py-4 max-w-2xl mx-auto w-full">
        {loading && (
          <div data-ocid="articles.loading_state" className="space-y-3">
            {[...Array(6)].map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list
              <Skeleton key={i} className="h-16 w-full rounded-xl" />
            ))}
          </div>
        )}

        {!loading && view === "search" && (
          <div>
            {!q && (
              <div className="text-center py-16">
                <div className="text-5xl mb-4">🔍</div>
                <p className="text-gray-500 text-sm">
                  Start typing to search articles
                </p>
                <p className="text-gray-400 text-xs mt-1">
                  Search by article number, name, or keyword
                </p>
              </div>
            )}
            {q && searchResults.length === 0 && (
              <div
                data-ocid="article.empty_state"
                className="text-center py-16"
              >
                <div className="text-5xl mb-4">🤷</div>
                <p className="text-gray-500 text-sm">
                  No articles found for &ldquo;{query}&rdquo;
                </p>
              </div>
            )}
            {q && searchResults.length > 0 && (
              <div>
                <p className="text-xs text-gray-500 mb-3">
                  {searchResults.length} result
                  {searchResults.length !== 1 ? "s" : ""} for &ldquo;{query}
                  &rdquo;
                </p>
                <div className="space-y-2">
                  {pagedSearch.map((a, i) => (
                    <div key={a.id} data-ocid={`article.item.${i + 1}`}>
                      <ArticleCard article={a} />
                    </div>
                  ))}
                </div>
                {pagedSearch.length < searchResults.length && (
                  <button
                    type="button"
                    data-ocid="load_more.button"
                    className="w-full mt-4 py-3 text-sm text-blue-700 font-medium bg-blue-50 rounded-xl border border-blue-200 hover:bg-blue-100 transition-colors"
                    onClick={() => setSearchPage((p) => p + 1)}
                  >
                    Load more ({searchResults.length - pagedSearch.length}{" "}
                    remaining)
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {!loading && view === "browse" && !selectedCategory && (
          <div>
            <p className="text-xs text-gray-500 mb-3">Browse by category</p>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((cat, i) => (
                <button
                  type="button"
                  key={cat}
                  data-ocid={`category.item.${i + 1}`}
                  className="bg-white rounded-xl border border-gray-200 p-4 text-left shadow-sm hover:border-blue-300 hover:shadow-md transition-all active:scale-[0.98]"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setCatPage(1);
                  }}
                >
                  <div className="text-2xl mb-2">
                    {CATEGORY_ICONS[cat] ?? "📄"}
                  </div>
                  <p className="text-xs font-semibold text-gray-800 leading-snug">
                    {cat}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {articles.filter((a) => a.category === cat).length} articles
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {!loading && view === "browse" && selectedCategory && (
          <div>
            <button
              type="button"
              className="flex items-center gap-1 text-blue-700 text-sm font-medium mb-3 hover:underline"
              onClick={() => setSelectedCategory(null)}
            >
              ← Back to categories
            </button>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">
                {CATEGORY_ICONS[selectedCategory] ?? "📄"}
              </span>
              <div>
                <h2 className="text-sm font-bold text-gray-900">
                  {selectedCategory}
                </h2>
                <p className="text-xs text-gray-500">
                  {categoryArticles.length} articles
                </p>
              </div>
            </div>
            {categoryArticles.length === 0 && (
              <div
                data-ocid="category.empty_state"
                className="text-center py-12"
              >
                <p className="text-gray-500 text-sm">
                  No articles in this category
                </p>
              </div>
            )}
            <div className="space-y-2">
              {pagedCat.map((a, i) => (
                <div key={a.id} data-ocid={`article.item.${i + 1}`}>
                  <ArticleCard article={a} />
                </div>
              ))}
            </div>
            {pagedCat.length < categoryArticles.length && (
              <button
                type="button"
                data-ocid="load_more.button"
                className="w-full mt-4 py-3 text-sm text-blue-700 font-medium bg-blue-50 rounded-xl border border-blue-200 hover:bg-blue-100 transition-colors"
                onClick={() => setCatPage((p) => p + 1)}
              >
                Load more ({categoryArticles.length - pagedCat.length}{" "}
                remaining)
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
