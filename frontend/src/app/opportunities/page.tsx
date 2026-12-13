'use client';

import React, { Suspense, useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Search,
  MapPin,
  Globe,
  Calendar,
  Bookmark,
  Briefcase,
  ArrowRight,
  SlidersHorizontal,
  ShieldCheck,
  Users,
  Coins,
  Code2,
  Clock,
  LayoutGrid,
  List,
  Crown,
  X,
  Laptop,
  Play,
  PenTool,
  ShoppingCart,
} from 'lucide-react';
import Navbar from '@/components/homepage/Navbar';
import HeroBackground from '@/components/homepage/HeroBackground';
import ListingHeroIllustration from '@/components/opportunities/ListingHeroIllustration';
import Footer from '@/components/Footer';
import { apiFetch } from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import type { Opportunity, Category } from '@/types';

const DURATION_OPTIONS = [
  'Less than 1 week',
  '1 – 2 weeks',
  '2 – 4 weeks',
  'More than 1 month',
];

const WORK_MODE_OPTIONS = [
  { key: '', label: 'All Work Modes' },
  { key: 'REMOTE', label: 'Remote' },
  { key: 'HYBRID', label: 'Hybrid' },
  { key: 'ONSITE', label: 'Onsite' },
];

function OpportunitiesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();

  const urlType = searchParams.get('type') || 'ALL';
  const [items, setItems] = useState<Opportunity[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const [q, setQ] = useState(searchParams.get('q') || '');
  const [locationFilter, setLocationFilter] = useState('');
  const [type, setType] = useState(urlType);
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [workMode, setWorkMode] = useState('');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [budgetMax, setBudgetMax] = useState(500000);
  const [selectedDurations, setSelectedDurations] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setType(searchParams.get('type') || 'ALL');
    setQ(searchParams.get('q') || '');
    setPage(1);
  }, [searchParams]);

  useEffect(() => {
    apiFetch<{ success: boolean; data: { categories: Category[] } }>('/public/taxonomy')
      .then((res) => setCategories(res.data.categories))
      .catch(() => {});
  }, []);

  const fetchList = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      const combinedQ = [q.trim(), locationFilter.trim()].filter(Boolean).join(' ');
      if (combinedQ) params.set('q', combinedQ);
      if (type && type !== 'ALL') params.set('type', type);
      if (category) params.set('category', category);
      if (workMode) params.set('workMode', workMode);
      if (sort) params.set('sort', sort);
      params.set('page', String(page));
      params.set('limit', '9');

      const res = await apiFetch<{
        success: boolean;
        data: { items: Opportunity[]; pagination: { total: number; totalPages: number } };
      }>(`/opportunities?${params.toString()}`);

      setItems(res.data.items);
      setTotal(res.data.pagination.total);
      setTotalPages(res.data.pagination.totalPages || 1);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [q, locationFilter, type, category, workMode, sort, page]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const handleToggleSave = async (oppId: string) => {
    if (!user) {
      router.push('/login');
      return;
    }
    try {
      const res = await apiFetch<{ success: boolean; saved: boolean }>(`/opportunities/${oppId}/save`, {
        method: 'POST',
      });
      setItems((prev) => prev.map((o) => (o.id === oppId ? { ...o, isSaved: res.saved } : o)));
    } catch {
      // ignore
    }
  };

  const clearAllFilters = () => {
    setQ('');
    setLocationFilter('');
    setCategory('');
    setWorkMode('');
    setBudgetMax(10000);
    setSelectedDurations([]);
    setPage(1);
  };

  const isProjectsMode = type === 'FREELANCE' || type === 'PROJECT';
  const activeNavTab =
    type === 'FREELANCE' || type === 'PROJECT'
      ? 'freelance'
      : type === 'JOB'
      ? 'jobs'
      : type === 'INTERNSHIP'
      ? 'internships'
      : type === 'REMOTE'
      ? 'remote'
      : 'jobs';

  const heroTitle = isProjectsMode
    ? 'Explore Freelance Projects'
    : type === 'INTERNSHIP'
    ? 'Explore Paid Internships'
    : type === 'REMOTE'
    ? 'Explore Remote Jobs'
    : type === 'JOB'
    ? 'Explore Job Opportunities'
    : 'Explore All Opportunities';

  const heroSubtitle = isProjectsMode
    ? 'Find exciting freelance projects, work with real clients and grow your skills.'
    : 'Discover verified job openings, internships, and remote opportunities from top companies.';

  const cardIcons = [
    { Icon: Laptop, bg: 'bg-[#E6DCFF] text-[#6735E8]' },
    { Icon: Play, bg: 'bg-pink-100 text-pink-600' },
    { Icon: PenTool, bg: 'bg-sky-100 text-sky-600' },
    { Icon: ShoppingCart, bg: 'bg-emerald-100 text-emerald-600' },
  ];

  const SidebarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-[#E6DCFF]">
        <div className="flex items-center gap-2 text-base font-extrabold text-[#14132F]">
          <SlidersHorizontal className="w-4 h-4 text-[#7135F5]" />
          <span>Filters</span>
        </div>
        <button
          type="button"
          onClick={clearAllFilters}
          className="text-xs font-bold text-[#7135F5] hover:underline"
        >
          Clear All
        </button>
      </div>

      {/* Category / Project Type */}
      <div>
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#14132F] mb-3">
          {isProjectsMode ? 'Project Type' : 'Job Category'}
        </h3>
        <div className="space-y-2.5 text-xs">
          <label className="flex items-center justify-between cursor-pointer">
            <span className="flex items-center gap-2.5 font-semibold text-[#14132F]">
              <input
                type="radio"
                name="cat"
                checked={category === ''}
                onChange={() => {
                  setPage(1);
                  setCategory('');
                }}
                className="accent-[#7135F5] w-4 h-4"
              />
              {isProjectsMode ? 'All Projects' : 'All Categories'}
            </span>
            <span className="text-[#656783] font-medium">{total}</span>
          </label>
          {categories.map((cat) => (
            <label key={cat.id} className="flex items-center justify-between cursor-pointer">
              <span className="flex items-center gap-2.5 font-medium text-[#656783] hover:text-[#14132F]">
                <input
                  type="radio"
                  name="cat"
                  checked={category === cat.slug}
                  onChange={() => {
                    setPage(1);
                    setCategory(cat.slug);
                  }}
                  className="accent-[#7135F5] w-4 h-4"
                />
                {cat.name}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Budget / Salary Range */}
      <div className="pt-4 border-t border-[#E6DCFF]">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#14132F] mb-3">
          {isProjectsMode ? 'Budget Range' : 'Compensation Range'}
        </h3>
        <input
          type="range"
          min={100}
          max={500000}
          step={5000}
          value={budgetMax}
          onChange={(e) => setBudgetMax(Number(e.target.value))}
          className="w-full accent-[#7135F5] cursor-pointer"
        />
        <div className="flex items-center justify-between text-xs font-semibold text-[#656783] mt-1.5">
          <span>₹0</span>
          <span className="text-[#7135F5] font-bold">
            ₹{budgetMax.toLocaleString('en-IN')}
            {budgetMax >= 500000 ? '+' : ''}
          </span>
        </div>
      </div>

      {/* Project Duration / Work Mode */}
      <div className="pt-4 border-t border-[#E6DCFF]">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#14132F] mb-3">
          {isProjectsMode ? 'Project Duration' : 'Work Mode'}
        </h3>
        {isProjectsMode ? (
          <div className="space-y-2.5 text-xs">
            {DURATION_OPTIONS.map((dur) => {
              const checked = selectedDurations.includes(dur);
              return (
                <label key={dur} className="flex items-center gap-2.5 cursor-pointer text-[#656783] hover:text-[#14132F]">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      setSelectedDurations((prev) =>
                        checked ? prev.filter((d) => d !== dur) : [...prev, dur]
                      )
                    }
                    className="accent-[#7135F5] w-4 h-4 rounded"
                  />
                  <span>{dur}</span>
                </label>
              );
            })}
          </div>
        ) : (
          <div className="space-y-2.5 text-xs">
            {WORK_MODE_OPTIONS.map((wm) => (
              <label key={wm.label} className="flex items-center gap-2.5 cursor-pointer text-[#656783] hover:text-[#14132F]">
                <input
                  type="radio"
                  name="wm"
                  checked={workMode === wm.key}
                  onChange={() => {
                    setPage(1);
                    setWorkMode(wm.key);
                  }}
                  className="accent-[#7135F5] w-4 h-4"
                />
                <span>{wm.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7FF] text-[#14132F]">
      {/* TOP DARK COSMIC HERO BANNER */}
      <section className="relative text-white pb-10">
        <HeroBackground />
        <Navbar activeTab={activeNavTab} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-6">
            {/* Left Copy & Search */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full lg:w-[58%] space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#7135F5]/25 border border-[#8A45FF]/40 text-xs font-semibold text-[#C6C4DF]">
                {isProjectsMode ? <Code2 className="w-3.5 h-3.5 text-[#73C7FF]" /> : <Briefcase className="w-3.5 h-3.5 text-[#A56AFF]" />}
                <span>{isProjectsMode ? 'Freelance Projects' : 'Verified Opportunities'}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight">
                {heroTitle}
              </h1>

              <p className="text-sm sm:text-[15px] text-[#C6C4DF] max-w-xl">
                {heroSubtitle}
              </p>

              {/* White Pill Search Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setPage(1);
                  fetchList();
                }}
                className="bg-white rounded-2xl sm:rounded-full p-1.5 shadow-[0_14px_38px_rgba(113,53,245,0.3)] flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-xl"
              >
                <div className="flex items-center gap-2.5 pl-4 flex-1">
                  <Search className="w-4 h-4 text-[#656783] shrink-0" />
                  <input
                    type="text"
                    value={q}
                    onChange={(e) => {
                      setPage(1);
                      setQ(e.target.value);
                    }}
                    placeholder={
                      isProjectsMode
                        ? 'Search projects (e.g. website, design, app, video...)'
                        : 'Search jobs, skills, companies...'
                    }
                    className="w-full py-2 text-xs sm:text-sm text-[#14132F] placeholder:text-[#656783]/75 focus:outline-none bg-transparent"
                  />
                </div>
                <div className="hidden sm:block w-px h-6 bg-slate-200" />
                <div className="flex items-center gap-1.5 px-3">
                  <MapPin className="w-4 h-4 text-[#656783] shrink-0" />
                  <select
                    value={locationFilter}
                    onChange={(e) => {
                      setPage(1);
                      setLocationFilter(e.target.value);
                    }}
                    className="py-1.5 text-xs font-semibold text-[#656783] bg-transparent focus:outline-none"
                  >
                    <option value="">All Locations</option>
                    <option value="Remote">Remote</option>
                    <option value="Indore">Indore</option>
                    <option value="Bengaluru">Bengaluru</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-xl sm:rounded-full bg-gradient-to-r from-[#8A45FF] to-[#5720DC] text-white text-xs sm:text-sm font-bold shadow-md shadow-[#7135F5]/40 shrink-0"
                >
                  <span>Search</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>

              {/* 4 Dark Glass Trust Pills */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {[
                  { Icon: ShieldCheck, label: isProjectsMode ? '3K+ Projects' : '3K+ Jobs' },
                  { Icon: Users, label: isProjectsMode ? 'Trusted Clients' : 'Verified Companies' },
                  { Icon: ShieldCheck, label: 'Secure & Private' },
                  { Icon: Coins, label: 'Pay-per-Access' },
                ].map(({ Icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.09] backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white/95"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#A56AFF]" />
                    <span>{label}</span>
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right 3D Illustration */}
            <div className="w-full lg:w-[42%]">
              <ListingHeroIllustration isProjects={isProjectsMode} />
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT: SIDEBAR FILTERS + LISTINGS */}
      <main
        className="flex-1 py-10"
        style={{
          background:
            'radial-gradient(circle at 15% 20%, rgba(165, 106, 255, 0.14) 0%, transparent 45%), radial-gradient(circle at 85% 40%, rgba(115, 199, 255, 0.16) 0%, transparent 45%), linear-gradient(180deg, #EFEFFF 0%, #F8F7FF 55%, #E9F0FF 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Desktop Sidebar Filters */}
            <aside className="hidden lg:block lg:col-span-3 bg-white/80 backdrop-blur-2xl rounded-[24px] border border-white/95 p-6 shadow-[0_14px_38px_-12px_rgba(20,19,47,0.08)] sticky top-24">
              {SidebarContent}
            </aside>

            {/* Right Listings Area */}
            <div className="lg:col-span-9 space-y-5">
              {/* Top Sort & View Toggle Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(true)}
                    className="lg:hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/85 border border-[#E6DCFF] text-xs font-bold text-[#14132F] shadow-sm"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#7135F5]" />
                    <span>Filters</span>
                  </button>
                  <div className="text-base sm:text-lg font-extrabold text-[#14132F]">
                    <span className="text-[#7135F5]">{total}</span>{' '}
                    {isProjectsMode ? 'Freelance Projects Found' : 'Opportunities Found'}
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1.5 bg-white/85 border border-[#E6DCFF] rounded-xl px-3 py-1.5 text-xs">
                    <span className="text-[#656783]">Sort by:</span>
                    <select
                      value={sort}
                      onChange={(e) => {
                        setPage(1);
                        setSort(e.target.value);
                      }}
                      className="font-bold text-[#14132F] bg-transparent focus:outline-none cursor-pointer"
                    >
                      <option value="newest">Latest</option>
                      <option value="popular">Most Popular</option>
                      <option value="cost_asc">Lowest Credits</option>
                      <option value="cost_desc">Highest Credits</option>
                    </select>
                  </div>

                  <div className="hidden sm:flex items-center bg-white/85 border border-[#E6DCFF] rounded-xl p-1">
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      aria-label="Grid view"
                      className={`p-1.5 rounded-lg transition-colors ${
                        viewMode === 'grid' ? 'bg-[#7135F5] text-white' : 'text-[#656783]'
                      }`}
                    >
                      <LayoutGrid className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      aria-label="List view"
                      className={`p-1.5 rounded-lg transition-colors ${
                        viewMode === 'list' ? 'bg-[#7135F5] text-white' : 'text-[#656783]'
                      }`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Cards List / Grid */}
              {loading ? (
                <div className="space-y-4">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-36 rounded-[22px] bg-white/75 border border-white animate-pulse" />
                  ))}
                </div>
              ) : items.length === 0 ? (
                <div className="bg-white/80 backdrop-blur-xl rounded-[24px] border border-white p-12 text-center shadow-sm">
                  <Briefcase className="w-12 h-12 text-[#7135F5]/40 mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-[#14132F]">No matching listings found</h3>
                  <p className="text-sm text-[#656783] mt-1">Try adjusting your search or filter selections.</p>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="mt-4 px-5 py-2 rounded-full bg-gradient-to-r from-[#8A45FF] to-[#5720DC] text-white text-xs font-bold"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 md:grid-cols-2 gap-5'
                      : 'space-y-4'
                  }
                >
                  {items.map((opp, idx) => {
                    const iconMeta = cardIcons[idx % cardIcons.length];
                    const CardIcon = iconMeta.Icon;
                    const postedDays = opp.createdAt
                      ? Math.max(1, Math.floor((Date.now() - new Date(opp.createdAt).getTime()) / 86400000))
                      : 2;

                    return (
                      <motion.div
                        key={opp.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, delay: idx * 0.04 }}
                        className={`bg-white/85 backdrop-blur-xl rounded-[22px] border border-white/95 p-5 shadow-[0_12px_34px_-12px_rgba(20,19,47,0.08)] hover:-translate-y-1 hover:border-[#8A45FF]/55 hover:shadow-[0_20px_42px_-12px_rgba(113,53,245,0.18)] transition-all duration-300 ${
                          viewMode === 'list'
                            ? 'flex flex-col md:flex-row md:items-center justify-between gap-5'
                            : 'flex flex-col justify-between gap-4'
                        }`}
                      >
                        <div className="flex items-start gap-4 flex-1 min-w-0">
                          <div
                            className={`w-13 h-13 rounded-2xl flex items-center justify-center shrink-0 ${iconMeta.bg}`}
                          >
                            <CardIcon className="w-6 h-6" />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <Link
                                href={`/opportunities/${opp.id}`}
                                className="text-[16px] font-extrabold text-[#14132F] hover:text-[#7135F5] transition-colors"
                              >
                                {opp.title}
                              </Link>
                              {opp.isFeatured && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-bold">
                                  <Crown className="w-3 h-3 fill-amber-500 text-amber-500" />
                                  Featured
                                </span>
                              )}
                            </div>

                            <p className="text-xs text-[#656783] mt-1 line-clamp-2 leading-relaxed">
                              {opp.shortDescription}
                            </p>

                            {opp.skills?.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 mt-2.5">
                                {opp.skills.slice(0, 4).map((s) => (
                                  <span
                                    key={s.id}
                                    className="px-2.5 py-0.5 rounded-full bg-[#F0ECFF] text-[#6735E8] text-[11px] font-semibold"
                                  >
                                    {s.name}
                                  </span>
                                ))}
                              </div>
                            )}

                            <div className="flex flex-wrap items-center gap-4 mt-3 text-[11px] text-[#656783]">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-[#7135F5]" />
                                Posted {postedDays} {postedDays === 1 ? 'day' : 'days'} ago
                              </span>
                              {opp.deadline && (
                                <span className="inline-flex items-center gap-1">
                                  <Calendar className="w-3.5 h-3.5 text-[#7135F5]" />
                                  Deadline:{' '}
                                  {new Date(opp.deadline).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric',
                                  })}
                                </span>
                              )}
                              <span className="inline-flex items-center gap-1 capitalize">
                                <Globe className="w-3.5 h-3.5 text-[#7135F5]" />
                                {opp.workMode.toLowerCase()}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Right Price + Points + CTA */}
                        <div
                          className={`flex items-center justify-between gap-4 shrink-0 ${
                            viewMode === 'list'
                              ? 'md:flex-col md:items-end md:border-l md:border-[#F0ECFF] md:pl-5'
                              : 'pt-3 border-t border-[#F0ECFF]'
                          }`}
                        >
                          <div className="flex items-start justify-between w-full md:w-auto gap-3">
                            <div className="md:text-right">
                              <div className="text-[15px] font-extrabold text-[#14132F]">
                                {opp.compensationText || 'Competitive'}
                              </div>
                              <div className="text-[11px] text-[#656783]">
                                {isProjectsMode ? 'Fixed Budget' : opp.employmentType || opp.workMode}
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleToggleSave(opp.id)}
                              aria-label="Save opportunity"
                              className="p-1.5 rounded-lg text-[#656783] hover:text-[#7135F5]"
                            >
                              <Bookmark
                                className={`w-4 h-4 ${opp.isSaved ? 'fill-[#7135F5] text-[#7135F5]' : ''}`}
                              />
                            </button>
                          </div>

                          <div className="flex items-center gap-2">
                            {['FREELANCE', 'PROJECT'].includes(opp.opportunityType) ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E6DCFF] text-[#6735E8] text-xs font-extrabold">
                                <Coins className="w-3 h-3" />
                                {opp.unlockCost} pts
                              </span>
                            ) : (
                              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold">
                                Free Apply
                              </span>
                            )}
                            <Link
                              href={`/opportunities/${opp.id}`}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#8A45FF] to-[#5720DC] text-white text-xs font-bold shadow-md shadow-[#7135F5]/25 hover:opacity-95 transition-opacity whitespace-nowrap"
                            >
                              <span>{isProjectsMode ? 'View Project' : 'View Details'}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pt-6 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => p - 1)}
                    className="px-4 py-2 rounded-full bg-white/85 border border-[#E6DCFF] text-xs font-bold disabled:opacity-50"
                  >
                    Previous
                  </button>
                  <span className="text-xs font-semibold text-[#656783] px-3">
                    Page {page} of {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => p + 1)}
                    className="px-4 py-2 rounded-full bg-white/85 border border-[#E6DCFF] text-xs font-bold disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 lg:hidden flex justify-end">
          <div className="w-80 max-w-full bg-white h-full p-6 overflow-y-auto shadow-2xl">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {SidebarContent}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default function OpportunitiesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8F7FF]" />}>
      <OpportunitiesContent />
    </Suspense>
  );
}
