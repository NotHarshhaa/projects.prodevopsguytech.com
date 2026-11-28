"use client";

import { useState, useMemo } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/components/ui/tabs";
import ProjectAccordion from "./ProjectAccordion";
import ProjectCardGrid from "./ProjectCardGrid";
import allProjects from "@/data/project.json";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, LayoutGrid, List, SlidersHorizontal, Sparkles, RotateCcw } from "lucide-react";

const tabVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
  hover: { scale: 1.05 }
};

const POPULAR_TECHS = [
  "All",
  "Terraform",
  "Kubernetes",
  "AWS",
  "Docker",
  "CI/CD",
  "GitHub Actions",
  "Security"
];

export default function ProjectTabs() {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedTech, setSelectedTech] = useState<string>("All");
  const [viewMode, setViewMode] = useState<'accordion' | 'grid'>('accordion');
  const [sortBy, setSortBy] = useState<'newest' | 'alphabetical'>('newest');

  const tabTypes = useMemo(() => {
    const types = new Set(allProjects.map((p) => p.type).filter(Boolean));
    return ["All", ...Array.from(types)];
  }, []);

  const filteredProjects = useMemo(() => {
    let result = [...allProjects];

    if (activeTab !== "All") {
      result = result.filter(
        (p) => p.type?.toLowerCase() === activeTab.toLowerCase()
      );
    }

    if (selectedTech !== "All") {
      result = result.filter((p) =>
        p.technologies?.some(
          (t) => t.toLowerCase() === selectedTech.toLowerCase()
        )
      );
    }

    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.technologies?.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
    } else if (sortBy === 'alphabetical') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [activeTab, selectedTech, searchQuery, sortBy]);

  const handleResetFilters = () => {
    setActiveTab("All");
    setSelectedTech("All");
    setSearchQuery("");
  };

  const isFiltered = activeTab !== "All" || selectedTech !== "All" || searchQuery.trim() !== "";

  return (
    <div className="w-full space-y-6 sm:space-y-8">
      {/* Category Tabs (shown only when multiple project types exist) */}
      {tabTypes.length > 2 && (
        <div className="flex justify-center w-full">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-auto">
            <TabsList className="relative flex flex-wrap justify-center gap-2 sm:gap-4 bg-transparent border-0 p-0 h-auto w-auto">
              {tabTypes.map((type, index) => (
                <motion.div
                  key={type}
                  variants={tabVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover="hover"
                  custom={index}
                >
                  <TabsTrigger
                    value={type}
                    className="relative rounded-pill border border-ash bg-parchment px-6 sm:px-8 py-3 sm:py-2.5 text-xs sm:text-sm font-medium uppercase tracking-tight text-graphite backdrop-blur-sm transition-all duration-300 hover:bg-periwinkle-mist/30 data-[state=active]:border-lake-blue data-[state=active]:bg-lake-blue data-[state=active]:text-white min-w-[80px] sm:min-w-[100px]"
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </TabsTrigger>
                </motion.div>
              ))}
            </TabsList>
          </Tabs>
        </div>
      )}

      {/* Search & Toolbar Bar */}
      <div className="relative rounded-3xl border border-ash bg-parchment p-4 sm:p-5 space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Live Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-smoke size-4" />
            <input
              type="text"
              aria-label="Search projects"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search DevOps projects, IaC, Kubernetes, tools..."
              className="w-full rounded-pill border border-ash bg-background pl-10 pr-9 py-2.5 text-base sm:text-sm text-off-black placeholder:text-smoke focus:border-lake-blue focus:outline-none focus:ring-2 focus:ring-lake-blue/30 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-smoke hover:text-off-black transition-colors p-1"
                title="Clear search"
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* Controls: Sort & View Mode */}
          <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
            {/* Sort Selector */}
            <div className="flex items-center gap-1.5 text-xs text-smoke">
              <SlidersHorizontal size={14} className="opacity-70" />
              <select
                aria-label="Sort projects"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'newest' | 'alphabetical')}
                className="rounded-pill border border-ash bg-background px-3 py-1.5 text-xs text-off-black focus:border-lake-blue focus:outline-none focus:ring-2 focus:ring-lake-blue/30 cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="alphabetical">Name (A-Z)</option>
              </select>
            </div>

            {/* View Mode Toggle: Accordion vs Grid */}
            <div className="inline-flex items-center rounded-3xl border border-ash bg-periwinkle-mist/20 p-1 gap-1">
              <button
                type="button"
                onClick={() => setViewMode('accordion')}
                title="Accordion View"
                className={`inline-flex items-center gap-1 rounded-pill px-2.5 py-1.5 text-xs font-medium transition-all ${
                  viewMode === 'accordion'
                    ? 'bg-background text-lake-blue shadow-sm'
                    : 'text-smoke hover:text-off-black'
                }`}
              >
                <List size={14} />
                <span className="hidden sm:inline">Details</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                title="Bento Grid View"
                className={`inline-flex items-center gap-1 rounded-pill px-2.5 py-1.5 text-xs font-medium transition-all ${
                  viewMode === 'grid'
                    ? 'bg-background text-lake-blue shadow-sm'
                    : 'text-smoke hover:text-off-black'
                }`}
              >
                <LayoutGrid size={14} />
                <span className="hidden sm:inline">Grid</span>
              </button>
            </div>
          </div>
        </div>

        {/* Popular Tech Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[11px] font-medium uppercase tracking-wider text-smoke mr-1 flex items-center gap-1">
            <Sparkles size={11} className="text-lake-blue" />
            Filter by Tech:
          </span>
          {POPULAR_TECHS.map((tech) => {
            const isSelected = selectedTech.toLowerCase() === tech.toLowerCase();
            return (
              <button
                type="button"
                key={tech}
                onClick={() => setSelectedTech(tech)}
                className={`rounded-pill px-3 py-0.5 text-xs font-medium uppercase tracking-tight transition-all cursor-pointer ${
                  isSelected
                    ? "bg-lake-blue text-white shadow-sm shadow-lake-blue/20"
                    : "border border-ash bg-background/50 text-graphite hover:bg-periwinkle-mist/30"
                }`}
              >
                {tech}
              </button>
            );
          })}
        </div>

        {/* Counter and Reset */}
        <div className="flex items-center justify-between text-xs text-smoke pt-1 border-t border-ash">
          <span>
            Showing <strong className="text-off-black">{filteredProjects.length}</strong> of{" "}
            <strong className="text-off-black">{allProjects.length}</strong> projects
          </span>

          {isFiltered && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1 text-lake-blue hover:underline font-medium cursor-pointer uppercase tracking-tight"
            >
              <RotateCcw size={11} />
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Projects Presentation */}
      <AnimatePresence mode="wait">
        {filteredProjects.length === 0 ? (
          /* Empty State */
          <motion.div
            key="empty-state"
            initial={{ opacity: 0, y: 11 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -11 }}
            className="rounded-3xl border border-dashed border-ash p-8 sm:p-12 text-center bg-parchment/50"
          >
            <div className="mx-auto size-12 rounded-3xl bg-lake-blue/10 text-lake-blue flex items-center justify-center mb-3">
              <Search size={22} />
            </div>
            <h3 className="text-lg font-serif font-normal text-off-black mb-1">No matching projects found</h3>
            <p className="text-sm text-graphite max-w-md mx-auto mb-4 leading-relaxed">
              We couldn't find any projects matching your current search or technology filters.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-2 rounded-pill bg-lake-blue text-white px-4 py-2 text-xs font-medium uppercase tracking-tight hover:bg-lake-blue/90 transition-all"
            >
              <RotateCcw size={13} />
              Clear all filters
            </button>
          </motion.div>
        ) : viewMode === 'accordion' ? (
          /* Accordion View */
          <motion.div
            key="accordion-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-3 sm:space-y-4"
          >
            {filteredProjects.map((project) => (
              <div key={project.slug}>
                <ProjectAccordion project={project} />
              </div>
            ))}
          </motion.div>
        ) : (
          /* Grid View */
          <motion.div
            key="grid-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          >
            {filteredProjects.map((project) => (
              <div key={project.slug}>
                <ProjectCardGrid project={project} />
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}